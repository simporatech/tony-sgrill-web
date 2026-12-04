interface ApiRequest {
  method?: string;
  headers: Record<string, string | string[] | undefined>;
  body?: unknown;
}

interface ApiResponse {
  status: (code: number) => ApiResponse;
  json: (body: unknown) => void;
  setHeader: (name: string, value: string) => void;
  end: () => void;
}

interface GitHubContentResponse {
  sha?: string;
  commit?: {
    sha?: string;
  };
  message?: string;
}

const DATA_TARGET_MAP: Record<string, string> = {
  promos: 'src/data/promos.json',
  menuItems: 'src/data/menuItems.json',
};

function getHeader(req: ApiRequest, name: string): string {
  const val = req.headers[name.toLowerCase()] ?? req.headers[name];
  if (Array.isArray(val)) return val[0] ?? '';
  return val ?? '';
}

function sanitizeFilename(rawName: string): string {
  const cleaned = rawName
    .toLowerCase()
    .replace(/[^a-z0-9._-]/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
  return cleaned || 'imagen.jpg';
}

async function githubRequest(
  url: string,
  token: string,
  options: RequestInit = {}
): Promise<{ ok: boolean; status: number; data: GitHubContentResponse }> {
  const response = await fetch(url, {
    ...options,
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2022-11-28',
      'Content-Type': 'application/json',
      'User-Agent': 'tonys-grill-admin-cms',
      ...(options.headers || {}),
    },
  });

  const data = (await response.json().catch(() => ({}))) as GitHubContentResponse;
  return { ok: response.ok, status: response.status, data };
}

export default async function handler(req: ApiRequest, res: ApiResponse) {
  if (req.method === 'OPTIONS') {
    res.setHeader('Allow', 'POST, OPTIONS');
    return res.status(204).end();
  }

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST, OPTIONS');
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  const adminPin = process.env.ADMIN_PIN;
  const githubToken = process.env.GITHUB_TOKEN;
  const githubOwner = process.env.GITHUB_OWNER;
  const githubRepo = process.env.GITHUB_REPO;

  if (!adminPin) {
    return res.status(500).json({ error: 'ADMIN_PIN is not configured on the server.' });
  }

  const providedPin = getHeader(req, 'x-admin-pin').trim();
  if (!providedPin || providedPin !== adminPin.trim()) {
    return res.status(401).json({ error: 'PIN incorrecto o no autorizado.' });
  }

  const body = (typeof req.body === 'string' ? JSON.parse(req.body) : req.body) as Record<
    string,
    unknown
  >;
  const action = typeof body?.action === 'string' ? body.action : '';

  if (action === 'verify') {
    return res.status(200).json({ ok: true });
  }

  if (!githubToken || !githubOwner || !githubRepo) {
    return res.status(500).json({
      error: 'Faltan variables de entorno de GitHub (GITHUB_TOKEN, GITHUB_OWNER, GITHUB_REPO).',
    });
  }

  const baseUrl = `https://api.github.com/repos/${githubOwner}/${githubRepo}/contents`;

  if (action === 'upload-image') {
    const rawBase64 = typeof body.base64 === 'string' ? body.base64 : '';
    const rawFilename = typeof body.filename === 'string' ? body.filename : 'foto.jpg';

    if (!rawBase64) {
      return res.status(400).json({ error: 'Falta la imagen en base64.' });
    }

    const cleanBase64 = rawBase64.replace(/^data:[^;]+;base64,/, '').trim();
    const safeName =
      rawFilename
        .replace(/[^a-zA-Z0-9.-]/g, '-')
        .toLowerCase()
        .replace(/-+/g, '-')
        .replace(/^-|-$/g, '') || 'imagen.jpg';
    const fileName = `${Date.now()}-${safeName}`;
    const repoPath = `public/images/uploads/${fileName}`;
    const publicPath = `/images/uploads/${fileName}`;

    const putRes = await githubRequest(`${baseUrl}/${repoPath}`, githubToken, {
      method: 'PUT',
      body: JSON.stringify({
        message: `cms: upload image ${fileName}`,
        content: cleanBase64,
        branch: 'main',
      }),
    });

    if (!putRes.ok) {
      return res.status(putRes.status || 502).json({
        error: `Error GitHub (${putRes.status}): ${putRes.data?.message || 'Error al subir la imagen a GitHub.'}`,
      });
    }

    return res.status(200).json({ ok: true, path: publicPath });
  }

  if (action === 'save-data') {
    const targetKey = typeof body.target === 'string' ? body.target : '';
    const repoPath = DATA_TARGET_MAP[targetKey];

    if (!repoPath) {
      return res.status(400).json({ error: 'Destino de datos inválido.' });
    }

    if (!Array.isArray(body.data)) {
      return res.status(400).json({ error: 'El campo data debe ser un arreglo JSON.' });
    }

    // Fetch current file SHA on main
    const getRes = await githubRequest(`${baseUrl}/${repoPath}?ref=main`, githubToken, {
      method: 'GET',
    });

    if (!getRes.ok || !getRes.data?.sha) {
      return res.status(getRes.status || 502).json({
        error: getRes.data?.message || `No se pudo obtener el SHA actual de ${repoPath}.`,
      });
    }

    const formattedJson = `${JSON.stringify(body.data, null, 2)}\n`;
    const encodedContent = Buffer.from(formattedJson, 'utf8').toString('base64');

    const putRes = await githubRequest(`${baseUrl}/${repoPath}`, githubToken, {
      method: 'PUT',
      body: JSON.stringify({
        message: `cms: update ${targetKey} from /admin`,
        content: encodedContent,
        sha: getRes.data.sha,
        branch: 'main',
      }),
    });

    if (!putRes.ok) {
      return res.status(putRes.status || 502).json({
        error: putRes.data?.message || `Error al guardar ${repoPath} en GitHub.`,
      });
    }

    return res.status(200).json({
      ok: true,
      commit: putRes.data?.commit?.sha ?? null,
    });
  }

  return res.status(400).json({ error: 'Acción no reconocida.' });
}

