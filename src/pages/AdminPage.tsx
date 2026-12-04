import React, { useEffect, useMemo, useRef, useState } from 'react';
import imageCompression from 'browser-image-compression';
import {
  Camera,
  CheckCircle2,
  Eye,
  EyeOff,
  Flame,
  Lock,
  LogOut,
  Pencil,
  Plus,
  Rocket,
  Search,
  UtensilsCrossed,
  X,
  AlertCircle,
  Loader2,
} from 'lucide-react';
import promosInitial from '../data/promos.json';
import menuItemsInitial from '../data/menuItems.json';
import { MENU_FILTER_CATEGORIES } from '../data/menuData';

interface AdminPromoItem {
  id: string;
  name?: string;
  price?: string | number;
  category?: string;
  emoji: string;
  badge: string;
  badgeColor: string;
  title: string;
  highlightPrice: string;
  schedule: string;
  description: string;
  terms: string;
  accentColor: string;
  image?: string;
  active?: boolean;
}

interface AdminMenuItem {
  id: string;
  name?: string;
  price?: number;
  category?: string;
  description?: string;
  image?: string;
  active?: boolean;
  categoria: string;
  slugCategoria: string;
  nombre: string;
  descripcion: string;
  precioQ: number;
  precioLabel?: string;
  imagen: string;
  destacado: boolean;
}

type AdminTab = 'promos' | 'menuItems';

const PIN_STORAGE_KEY = 'tonys_admin_pin';

const MENU_CATEGORY_OPTIONS = MENU_FILTER_CATEGORIES.filter((c) => c.slug !== 'todos');

function fileToBase64(file: File | Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result);
      } else {
        reject(new Error('No se pudo leer la imagen.'));
      }
    };
    reader.onerror = () => reject(new Error('Error al leer la imagen.'));
    reader.readAsDataURL(file);
  });
}

export const AdminPage: React.FC = () => {
  const [pinInput, setPinInput] = useState('');
  const [activePin, setActivePin] = useState<string>(() => sessionStorage.getItem(PIN_STORAGE_KEY) || '');
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState('');

  const [activeTab, setActiveTab] = useState<AdminTab>('promos');
  const [promos, setPromos] = useState<AdminPromoItem[]>(() =>
    (promosInitial as AdminPromoItem[]).map((p) => ({ ...p, active: p.active !== false }))
  );
  const [menuItems, setMenuItems] = useState<AdminMenuItem[]>(() =>
    (menuItemsInitial as AdminMenuItem[]).map((m) => ({ ...m, active: m.active !== false }))
  );

  const [dirtyPromos, setDirtyPromos] = useState(false);
  const [dirtyMenu, setDirtyMenu] = useState(false);

  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('todos');

  const [isSaving, setIsSaving] = useState(false);
  const [publishSuccess, setPublishSuccess] = useState(false);
  const [actionError, setActionError] = useState('');

  // Modal state
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formName, setFormName] = useState('');
  const [formPrice, setFormPrice] = useState('');
  const [formCategory, setFormCategory] = useState('asados-y-carnes');
  const [formBadge, setFormBadge] = useState('Promoción Especial');
  const [formSchedule, setFormSchedule] = useState('Todos los días');
  const [formDescription, setFormDescription] = useState('');
  const [formImage, setFormImage] = useState('');
  const [isUploadingImage, setIsUploadingImage] = useState(false);
  const [modalError, setModalError] = useState('');
  const [localPreviews, setLocalPreviews] = useState<Record<string, string>>({});

  const getImageSrc = (imgPath?: string) => {
    if (!imgPath) return '';
    return localPreviews[imgPath] || imgPath;
  };

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const verifyPinWithServer = async (pinToVerify: string): Promise<boolean> => {
    setAuthLoading(true);
    setAuthError('');
    try {
      const res = await fetch('/api/cms', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-pin': pinToVerify,
        },
        body: JSON.stringify({ action: 'verify' }),
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        setAuthError(errData.error || 'PIN incorrecto. Intenta de nuevo.');
        sessionStorage.removeItem(PIN_STORAGE_KEY);
        setIsUnlocked(false);
        return false;
      }

      sessionStorage.setItem(PIN_STORAGE_KEY, pinToVerify);
      setActivePin(pinToVerify);
      setIsUnlocked(true);
      return true;
    } catch {
      setAuthError('Error de conexión con el servidor. Verifica tu internet.');
      return false;
    } finally {
      setAuthLoading(false);
    }
  };

  useEffect(() => {
    const saved = sessionStorage.getItem(PIN_STORAGE_KEY);
    if (saved) {
      verifyPinWithServer(saved);
    }
  }, []);

  const handlePinSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!pinInput.trim()) {
      setAuthError('Ingresa tu PIN de acceso.');
      return;
    }
    await verifyPinWithServer(pinInput.trim());
  };

  const handleLogout = () => {
    sessionStorage.removeItem(PIN_STORAGE_KEY);
    setActivePin('');
    setPinInput('');
    setIsUnlocked(false);
  };

  const togglePromoVisibility = (id: string) => {
    setPromos((prev) =>
      prev.map((p) => (p.id === id ? { ...p, active: p.active === false } : p))
    );
    setDirtyPromos(true);
    setPublishSuccess(false);
  };

  const toggleMenuVisibility = (id: string) => {
    setMenuItems((prev) =>
      prev.map((m) => (m.id === id ? { ...m, active: m.active === false } : m))
    );
    setDirtyMenu(true);
    setPublishSuccess(false);
  };

  const openAddModal = () => {
    setEditingId(null);
    setFormName('');
    setFormPrice('');
    setFormCategory(categoryFilter !== 'todos' ? categoryFilter : 'asados-y-carnes');
    setFormBadge('Promoción Especial');
    setFormSchedule('Todos los días');
    setFormDescription('');
    setFormImage('');
    setActionError('');
    setModalError('');
    setModalOpen(true);
  };

  const openEditPromoModal = (promo: AdminPromoItem) => {
    setEditingId(promo.id);
    setFormName(promo.title || promo.name || '');
    setFormPrice(promo.highlightPrice || String(promo.price || ''));
    setFormBadge(promo.badge || 'Promoción Especial');
    setFormSchedule(promo.schedule || 'Todos los días');
    setFormDescription(promo.description || '');
    setFormImage(promo.image || '');
    setActionError('');
    setModalError('');
    setModalOpen(true);
  };

  const openEditMenuModal = (item: AdminMenuItem) => {
    setEditingId(item.id);
    setFormName(item.nombre || item.name || '');
    setFormPrice(String(item.precioQ ?? item.price ?? ''));
    setFormCategory(item.slugCategoria || item.category || 'asados-y-carnes');
    setFormDescription(item.descripcion || item.description || '');
    setFormImage(item.imagen || item.image || '');
    setActionError('');
    setModalError('');
    setModalOpen(true);
  };

  const handleImageSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploadingImage(true);
    setActionError('');
    setModalError('');
    try {
      const compressed = await imageCompression(file, {
        maxSizeMB: 0.25,
        maxWidthOrHeight: 1200,
        useWebWorker: true,
      });

      const base64 = await fileToBase64(compressed);

      const res = await fetch('/api/cms', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-pin': activePin,
        },
        body: JSON.stringify({
          action: 'upload-image',
          base64,
          filename: file.name || 'foto.jpg',
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.path) {
        throw new Error(data.error || `Error (${res.status}) al subir la foto a GitHub.`);
      }

      setLocalPreviews((prev) => ({ ...prev, [data.path]: base64 }));
      setFormImage(data.path);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Error al procesar o subir la foto.';
      setModalError(msg);
      setActionError(msg);
    } finally {
      setIsUploadingImage(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleSaveModal = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = formName.trim();
    const trimmedDesc = formDescription.trim();
    if (!trimmedName) {
      setActionError('El nombre es obligatorio.');
      return;
    }

    if (activeTab === 'promos') {
      const rawPrice = formPrice.trim() || 'Q0.00';
      const formattedPrice = rawPrice.startsWith('Q') || rawPrice.includes('x') ? rawPrice : `Q${rawPrice}`;

      if (editingId) {
        setPromos((prev) =>
          prev.map((p) =>
            p.id === editingId
              ? {
                  ...p,
                  title: trimmedName,
                  name: trimmedName,
                  highlightPrice: formattedPrice,
                  price: formattedPrice,
                  badge: formBadge.trim() || p.badge,
                  schedule: formSchedule.trim() || p.schedule,
                  description: trimmedDesc,
                  image: formImage || p.image,
                }
              : p
          )
        );
      } else {
        const newPromo: AdminPromoItem = {
          id: `promo-${Date.now()}`,
          emoji: '🔥',
          badge: formBadge.trim() || 'Promoción Especial',
          badgeColor: '#D90302',
          title: trimmedName,
          name: trimmedName,
          highlightPrice: formattedPrice,
          price: formattedPrice,
          category: 'Promociones',
          schedule: formSchedule.trim() || 'Todos los días',
          description: trimmedDesc,
          terms: 'Promoción válida en Tony’s Grill.',
          accentColor: '#D90302',
          image: formImage || '/images/promo-pizza-2x1.jpg',
          active: true,
        };
        setPromos((prev) => [newPromo, ...prev]);
      }
      setDirtyPromos(true);
    } else {
      const numericPrice = parseFloat(formPrice.replace(/[^0-9.]/g, '')) || 0;
      const catMeta =
        MENU_CATEGORY_OPTIONS.find((c) => c.slug === formCategory) || MENU_CATEGORY_OPTIONS[0];

      if (editingId) {
        setMenuItems((prev) =>
          prev.map((m) =>
            m.id === editingId
              ? {
                  ...m,
                  nombre: trimmedName,
                  name: trimmedName,
                  precioQ: numericPrice,
                  price: numericPrice,
                  categoria: catMeta.label,
                  slugCategoria: catMeta.slug,
                  category: catMeta.slug,
                  descripcion: trimmedDesc,
                  description: trimmedDesc,
                  imagen: formImage || m.imagen,
                  image: formImage || m.image,
                }
              : m
          )
        );
      } else {
        const newDish: AdminMenuItem = {
          id: `dish-${Date.now()}`,
          name: trimmedName,
          nombre: trimmedName,
          price: numericPrice,
          precioQ: numericPrice,
          category: catMeta.slug,
          categoria: catMeta.label,
          slugCategoria: catMeta.slug,
          description: trimmedDesc,
          descripcion: trimmedDesc,
          image: formImage || '/images/puyazo-importado.jpg',
          imagen: formImage || '/images/puyazo-importado.jpg',
          destacado: false,
          active: true,
        };
        setMenuItems((prev) => [newDish, ...prev]);
      }
      setDirtyMenu(true);
    }

    setPublishSuccess(false);
    setModalOpen(false);
  };

  const handlePublishAll = async () => {
    setIsSaving(true);
    setActionError('');
    setPublishSuccess(false);

    try {
      const saves: Array<{ target: AdminTab; data: unknown[] }> = [];
      if (dirtyPromos) saves.push({ target: 'promos', data: promos });
      if (dirtyMenu) saves.push({ target: 'menuItems', data: menuItems });
      if (saves.length === 0) {
        saves.push({
          target: activeTab,
          data: activeTab === 'promos' ? promos : menuItems,
        });
      }

      for (const item of saves) {
        const res = await fetch('/api/cms', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'x-admin-pin': activePin,
          },
          body: JSON.stringify({
            action: 'save-data',
            target: item.target,
            data: item.data,
          }),
        });

        const data = await res.json().catch(() => ({}));
        if (!res.ok) {
          throw new Error(data.error || `Error al publicar ${item.target}.`);
        }
      }

      setDirtyPromos(false);
      setDirtyMenu(false);
      setPublishSuccess(true);
    } catch (err) {
      setActionError(err instanceof Error ? err.message : 'Error al guardar y publicar cambios.');
    } finally {
      setIsSaving(false);
    }
  };

  const filteredPromos = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return promos;
    return promos.filter(
      (p) =>
        (p.title || '').toLowerCase().includes(q) ||
        (p.description || '').toLowerCase().includes(q)
    );
  }, [promos, searchQuery]);

  const filteredMenuItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return menuItems.filter((item) => {
      if (categoryFilter !== 'todos' && item.slugCategoria !== categoryFilter) return false;
      if (!q) return true;
      return (
        (item.nombre || '').toLowerCase().includes(q) ||
        (item.descripcion || '').toLowerCase().includes(q) ||
        (item.categoria || '').toLowerCase().includes(q)
      );
    });
  }, [menuItems, searchQuery, categoryFilter]);

  const hasUnsavedChanges = dirtyPromos || dirtyMenu;

  // ===================== PIN LOCK SCREEN =====================
  if (!isUnlocked) {
    return (
      <div className="min-h-screen bg-[#080808] text-white flex items-center justify-center px-4 py-8">
        <div className="w-full max-w-md bg-[#121212] border border-white/15 rounded-2xl p-6 sm:p-8 shadow-2xl space-y-6">
          <div className="text-center space-y-2">
            <div className="w-16 h-16 rounded-2xl bg-[#D90302]/15 border border-[#D90302]/40 flex items-center justify-center mx-auto">
              <Lock className="w-8 h-8 text-[#EBFA00]" />
            </div>
            <h1 className="font-serif text-2xl sm:text-3xl font-black text-white">
              Panel Tony&apos;s Grill
            </h1>
            <p className="text-sm text-zinc-400">
              Ingresa tu PIN de administrador para editar promociones y platillos.
            </p>
          </div>

          <form onSubmit={handlePinSubmit} className="space-y-4">
            <div>
              <label htmlFor="admin-pin-input" className="block text-xs font-bold uppercase tracking-wider text-zinc-400 mb-2">
                PIN de Acceso
              </label>
              <input
                id="admin-pin-input"
                type="password"
                inputMode="numeric"
                autoComplete="current-password"
                value={pinInput}
                onChange={(e) => setPinInput(e.target.value)}
                placeholder="••••"
                className="w-full min-h-[56px] px-4 rounded-xl bg-[#080808] border-2 border-white/20 focus:border-[#EBFA00] text-white text-2xl font-bold text-center tracking-[0.4em] focus:outline-none"
              />
            </div>

            {authError && (
              <div className="p-3.5 rounded-xl bg-[#D90302]/15 border border-[#D90302]/50 text-sm text-red-200 flex items-center gap-2">
                <AlertCircle className="w-5 h-5 text-[#D90302] shrink-0" />
                <span>{authError}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={authLoading}
              className="w-full min-h-[56px] px-6 rounded-xl bg-[#D90302] hover:bg-[#b00201] text-white font-extrabold text-base uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-[#D90302]/30 transition-all cursor-pointer disabled:opacity-60"
            >
              {authLoading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>Verificando...</span>
                </>
              ) : (
                <span>Entrar al Panel</span>
              )}
            </button>
          </form>
        </div>
      </div>
    );
  }

  // ===================== ADMIN DASHBOARD =====================
  return (
    <div className="min-h-screen bg-[#080808] text-white pb-32">
      {/* Top Header */}
      <header className="sticky top-0 z-30 bg-[#080808]/95 backdrop-blur-md border-b border-white/10 px-4 py-3 sm:px-6">
        <div className="max-w-4xl mx-auto flex items-center justify-between gap-3">
          <div>
            <h1 className="font-serif text-xl sm:text-2xl font-black text-white leading-tight">
              Admin <span className="text-[#D90302]">Tony&apos;s Grill</span>
            </h1>
            <p className="text-xs text-zinc-400">Gestión rápida de menú y promociones</p>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="min-h-[48px] px-4 rounded-xl bg-[#121212] hover:bg-[#1e1e1e] border border-white/15 text-xs sm:text-sm font-bold text-zinc-200 flex items-center gap-2 cursor-pointer"
          >
            <LogOut className="w-4 h-4 text-[#EBFA00]" />
            <span>Salir</span>
          </button>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 pt-5 space-y-5">
        {/* Confirmation / Error Banners */}
        {publishSuccess && (
          <div className="p-4 rounded-2xl bg-[#03AF45]/15 border-2 border-[#03AF45] text-white flex items-start gap-3 shadow-lg">
            <CheckCircle2 className="w-6 h-6 text-[#03AF45] shrink-0 mt-0.5" />
            <div>
              <p className="font-extrabold text-base">
                ¡Listo! Los cambios aparecerán en la página en ~40 segundos.
              </p>
              <p className="text-xs sm:text-sm text-zinc-300 mt-0.5">
                Vercel ya está actualizando la versión pública automáticamente.
              </p>
            </div>
          </div>
        )}

        {actionError && (
          <div className="p-4 rounded-2xl bg-[#D90302]/15 border-2 border-[#D90302] text-red-100 flex items-start gap-3">
            <AlertCircle className="w-6 h-6 text-[#D90302] shrink-0 mt-0.5" />
            <span className="text-sm font-semibold">{actionError}</span>
          </div>
        )}

        {/* Two Big Dashboard Tabs */}
        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => {
              setActiveTab('promos');
              setSearchQuery('');
            }}
            className={`min-h-[56px] px-4 rounded-2xl font-extrabold text-sm sm:text-base flex items-center justify-center gap-2 transition-all cursor-pointer border-2 ${
              activeTab === 'promos'
                ? 'bg-[#D90302] text-white border-[#EBFA00] shadow-lg shadow-[#D90302]/30'
                : 'bg-[#121212] text-zinc-300 border-white/15 hover:border-white/30'
            }`}
          >
            <Flame className="w-5 h-5 text-[#EBFA00] shrink-0" />
            <span>🔥 Promociones ({promos.length})</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setActiveTab('menuItems');
              setSearchQuery('');
            }}
            className={`min-h-[56px] px-4 rounded-2xl font-extrabold text-sm sm:text-base flex items-center justify-center gap-2 transition-all cursor-pointer border-2 ${
              activeTab === 'menuItems'
                ? 'bg-[#D90302] text-white border-[#EBFA00] shadow-lg shadow-[#D90302]/30'
                : 'bg-[#121212] text-zinc-300 border-white/15 hover:border-white/30'
            }`}
          >
            <UtensilsCrossed className="w-5 h-5 text-[#EBFA00] shrink-0" />
            <span>🍽️ Menú Web ({menuItems.length})</span>
          </button>
        </div>

        {/* Search, Category Filter & Add New */}
        <div className="bg-[#121212] border border-white/15 rounded-2xl p-4 space-y-3">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="w-5 h-5 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={
                  activeTab === 'promos' ? 'Buscar promoción...' : 'Buscar platillo por nombre...'
                }
                className="w-full min-h-[52px] pl-11 pr-4 rounded-xl bg-[#080808] border border-white/20 focus:border-[#EBFA00] text-sm sm:text-base text-white placeholder-zinc-500 focus:outline-none"
              />
            </div>

            {activeTab === 'menuItems' && (
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="min-h-[52px] px-4 rounded-xl bg-[#080808] border border-white/20 focus:border-[#EBFA00] text-sm sm:text-base font-semibold text-white focus:outline-none"
              >
                <option value="todos">Todas las Categorías</option>
                {MENU_CATEGORY_OPTIONS.map((cat) => (
                  <option key={cat.slug} value={cat.slug}>
                    {cat.label}
                  </option>
                ))}
              </select>
            )}
          </div>

          <button
            type="button"
            onClick={openAddModal}
            className="w-full min-h-[52px] px-5 rounded-xl bg-[#EBFA00] hover:bg-[#d8e600] text-[#080808] font-extrabold text-sm sm:text-base flex items-center justify-center gap-2 shadow-lg transition-all cursor-pointer"
          >
            <Plus className="w-5 h-5" />
            <span>
              {activeTab === 'promos' ? 'Agregar Nueva Promoción' : 'Agregar Nuevo Platillo'}
            </span>
          </button>
        </div>

        {/* Items List */}
        <div className="space-y-3">
          {activeTab === 'promos'
            ? filteredPromos.map((promo) => {
                const isVisible = promo.active !== false;
                return (
                  <div
                    key={promo.id}
                    className={`bg-[#121212] border rounded-2xl p-4 flex flex-col gap-3 transition-all ${
                      isVisible ? 'border-white/15' : 'border-white/5 opacity-65'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      {promo.image && (
                        <img
                          src={getImageSrc(promo.image)}
                          alt={promo.title}
                          className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl object-cover shrink-0 border border-white/10"
                        />
                      )}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="font-bold text-base sm:text-lg text-white leading-snug">
                            {promo.title}
                          </h3>
                          <span className="font-extrabold text-base text-[#EBFA00] shrink-0">
                            {promo.highlightPrice}
                          </span>
                        </div>
                        <p className="text-xs font-semibold text-zinc-400 mt-0.5">{promo.badge}</p>
                        <p className="text-xs sm:text-sm text-zinc-400 line-clamp-2 mt-1">
                          {promo.description}
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2.5 pt-2 border-t border-white/10">
                      <button
                        type="button"
                        onClick={() => togglePromoVisibility(promo.id)}
                        className={`min-h-[52px] px-3 rounded-xl font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all cursor-pointer border ${
                          isVisible
                            ? 'bg-[#03AF45] text-white border-[#03AF45]'
                            : 'bg-[#1c1c20] text-zinc-300 border-white/20'
                        }`}
                      >
                        {isVisible ? (
                          <>
                            <Eye className="w-4 h-4 shrink-0" />
                            <span>Visible en la Web</span>
                          </>
                        ) : (
                          <>
                            <EyeOff className="w-4 h-4 shrink-0" />
                            <span>Oculto</span>
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => openEditPromoModal(promo)}
                        className="min-h-[52px] px-3 rounded-xl bg-[#1E1E22] hover:bg-[#2a2a30] border border-white/20 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <Pencil className="w-4 h-4 text-[#EBFA00] shrink-0" />
                        <span>Editar</span>
                      </button>
                    </div>
                  </div>
                );
              })
            : filteredMenuItems.map((item) => {
                const isVisible = item.active !== false;
                return (
                  <div
                    key={item.id}
                    className={`bg-[#121212] border rounded-2xl p-4 flex flex-col gap-3 transition-all ${
                      isVisible ? 'border-white/15' : 'border-white/5 opacity-65'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      {item.imagen && (
                        <img
                          src={getImageSrc(item.imagen)}
                          alt={item.nombre}
                          className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl object-cover shrink-0 border border-white/10"
                        />
                      )}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="font-bold text-base sm:text-lg text-white leading-snug">
                            {item.nombre}
                          </h3>
                          <span className="font-extrabold text-base text-[#EBFA00] shrink-0">
                            {item.precioLabel || `Q${Number(item.precioQ || 0).toFixed(2)}`}
                          </span>
                        </div>
                        <p className="text-xs font-semibold text-zinc-400 mt-0.5">
                          {item.categoria}
                        </p>
                        <p className="text-xs sm:text-sm text-zinc-400 line-clamp-2 mt-1">
                          {item.descripcion}
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2.5 pt-2 border-t border-white/10">
                      <button
                        type="button"
                        onClick={() => toggleMenuVisibility(item.id)}
                        className={`min-h-[52px] px-3 rounded-xl font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all cursor-pointer border ${
                          isVisible
                            ? 'bg-[#03AF45] text-white border-[#03AF45]'
                            : 'bg-[#1c1c20] text-zinc-300 border-white/20'
                        }`}
                      >
                        {isVisible ? (
                          <>
                            <Eye className="w-4 h-4 shrink-0" />
                            <span>Visible en la Web</span>
                          </>
                        ) : (
                          <>
                            <EyeOff className="w-4 h-4 shrink-0" />
                            <span>Oculto</span>
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => openEditMenuModal(item)}
                        className="min-h-[52px] px-3 rounded-xl bg-[#1E1E22] hover:bg-[#2a2a30] border border-white/20 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <Pencil className="w-4 h-4 text-[#EBFA00] shrink-0" />
                        <span>Editar</span>
                      </button>
                    </div>
                  </div>
                );
              })}
        </div>
      </main>

      {/* Sticky Bottom Save & Publish Bar */}
      <div className="fixed bottom-0 inset-x-0 z-40 bg-[#080808]/95 backdrop-blur-md border-t border-white/15 px-4 py-3">
        <div className="max-w-4xl mx-auto">
          <button
            type="button"
            disabled={isSaving}
            onClick={handlePublishAll}
            className={`w-full min-h-[56px] px-6 rounded-2xl font-extrabold text-sm sm:text-base uppercase tracking-wider flex items-center justify-center gap-2.5 shadow-xl transition-all cursor-pointer disabled:opacity-60 ${
              hasUnsavedChanges
                ? 'bg-[#D90302] hover:bg-[#b00201] text-white border-2 border-[#EBFA00]'
                : 'bg-[#1a1a1f] hover:bg-[#25252c] text-zinc-200 border border-white/20'
            }`}
          >
            {isSaving ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin text-[#EBFA00]" />
                <span>Publicando cambios en GitHub...</span>
              </>
            ) : (
              <>
                <Rocket className="w-5 h-5 text-[#EBFA00]" />
                <span>
                  🚀 Guardar y Publicar Cambios{hasUnsavedChanges ? ' (Pendientes)' : ''}
                </span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Add / Edit Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div className="w-full sm:max-w-lg bg-[#121212] border border-white/20 rounded-t-3xl sm:rounded-3xl p-5 sm:p-6 max-h-[92vh] overflow-y-auto space-y-4">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <h2 className="font-serif text-xl font-bold text-white">
                {editingId
                  ? activeTab === 'promos'
                    ? 'Editar Promoción'
                    : 'Editar Platillo'
                  : activeTab === 'promos'
                  ? 'Nueva Promoción'
                  : 'Nuevo Platillo'}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="min-h-[48px] min-w-[48px] rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center text-white cursor-pointer"
                aria-label="Cerrar"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveModal} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-zinc-400 mb-1.5">
                  Nombre *
                </label>
                <input
                  type="text"
                  required
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  placeholder="Ej. Puyazo Importado 12 oz"
                  className="w-full min-h-[52px] px-4 rounded-xl bg-[#080808] border border-white/20 focus:border-[#EBFA00] text-white text-base focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-zinc-400 mb-1.5">
                    Precio (Q) *
                  </label>
                  <input
                    type="text"
                    required
                    value={formPrice}
                    onChange={(e) => setFormPrice(e.target.value)}
                    placeholder={activeTab === 'promos' ? 'Ej. Q59.00 o 2x1' : 'Ej. 140.00'}
                    className="w-full min-h-[52px] px-4 rounded-xl bg-[#080808] border border-white/20 focus:border-[#EBFA00] text-white text-base focus:outline-none"
                  />
                </div>

                {activeTab === 'menuItems' ? (
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-zinc-400 mb-1.5">
                      Categoría
                    </label>
                    <select
                      value={formCategory}
                      onChange={(e) => setFormCategory(e.target.value)}
                      className="w-full min-h-[52px] px-4 rounded-xl bg-[#080808] border border-white/20 focus:border-[#EBFA00] text-white text-base focus:outline-none"
                    >
                      {MENU_CATEGORY_OPTIONS.map((cat) => (
                        <option key={cat.slug} value={cat.slug}>
                          {cat.label}
                        </option>
                      ))}
                    </select>
                  </div>
                ) : (
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-zinc-400 mb-1.5">
                      Etiqueta / Días
                    </label>
                    <input
                      type="text"
                      value={formBadge}
                      onChange={(e) => setFormBadge(e.target.value)}
                      placeholder="Ej. Martes y Jueves"
                      className="w-full min-h-[52px] px-4 rounded-xl bg-[#080808] border border-white/20 focus:border-[#EBFA00] text-white text-base focus:outline-none"
                    />
                  </div>
                )}
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-zinc-400 mb-1.5">
                  Descripción corta
                </label>
                <textarea
                  rows={3}
                  value={formDescription}
                  onChange={(e) => setFormDescription(e.target.value)}
                  placeholder="Describe brevemente el platillo o promoción..."
                  className="w-full px-4 py-3 rounded-xl bg-[#080808] border border-white/20 focus:border-[#EBFA00] text-white text-base focus:outline-none resize-none"
                />
              </div>

              {/* Photo Upload */}
              <div className="space-y-2.5">
                <label className="block text-xs font-bold uppercase tracking-wider text-zinc-400">
                  Fotografía
                </label>

                {formImage && (
                  <div className="flex items-center gap-3 p-2.5 rounded-xl bg-[#080808] border border-white/10">
                    <img
                      src={getImageSrc(formImage)}
                      alt="Vista previa"
                      className="w-16 h-16 rounded-lg object-cover shrink-0"
                    />
                    <span className="text-xs text-zinc-400 truncate">{formImage}</span>
                  </div>
                )}

                {modalError && (
                  <div className="p-3.5 rounded-xl bg-[#D90302]/20 border-2 border-[#D90302] text-red-100 flex items-start gap-2.5 text-sm font-semibold">
                    <AlertCircle className="w-5 h-5 text-[#D90302] shrink-0 mt-0.5" />
                    <span>{modalError}</span>
                  </div>
                )}

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  capture="environment"
                  onChange={handleImageSelect}
                  className="hidden"
                />

                <button
                  type="button"
                  disabled={isUploadingImage}
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full min-h-[56px] px-5 rounded-xl bg-[#1E1E24] hover:bg-[#2a2a32] border-2 border-[#EBFA00]/50 text-white font-bold text-sm sm:text-base flex items-center justify-center gap-2.5 cursor-pointer disabled:opacity-60"
                >
                  {isUploadingImage ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin text-[#EBFA00]" />
                      <span>Comprimiendo y subiendo foto...</span>
                    </>
                  ) : (
                    <>
                      <Camera className="w-5 h-5 text-[#EBFA00]" />
                      <span>📷 Tomar o Subir Foto</span>
                    </>
                  )}
                </button>
              </div>

              <button
                type="submit"
                disabled={isUploadingImage}
                className="w-full min-h-[56px] px-6 rounded-xl bg-[#D90302] hover:bg-[#b00201] text-white font-extrabold text-base uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg cursor-pointer disabled:opacity-60"
              >
                <span>{editingId ? 'Guardar Cambios en Lista' : 'Agregar a la Lista'}</span>
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

