import { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { X, ZoomIn, ZoomOut, RotateCcw, ChevronLeft, ChevronRight, Info } from "lucide-react";
import { ScrollReveal } from "./ScrollReveal";
import { MagneticButton } from "./MagneticButton";
import { SpotlightCard } from "./SpotlightCard";
import { ScrambleText } from "./ScrambleText";

interface PortfolioItem {
  id: number;
  category: "social" | "product" | "model";
  title: string;
  client: string;
  tag: string;
  image: string;
  aspect: string;
  description: string;
}

interface PortfolioProps {
  isDark: boolean;
}

export const Portfolio: React.FC<PortfolioProps> = ({ isDark }) => {
  const [activeTab, setActiveTab] = useState<"all" | "social" | "product" | "model">("all");
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);
  const [zoomScale, setZoomScale] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [showDetails, setShowDetails] = useState(false);
  const dragRef = useRef({
    active: false,
    moved: false,
    startX: 0,
    startY: 0,
    originX: 0,
    originY: 0,
  });
  const pinchRef = useRef({
    active: false,
    startDist: 0,
    startScale: 1,
  });

  const openLightbox = (item: PortfolioItem) => {
    setSelectedItem(item);
    setZoomScale(1);
    setPan({ x: 0, y: 0 });
    setShowDetails(false);
  };

  const closeLightbox = () => {
    setSelectedItem(null);
    setZoomScale(1);
    setPan({ x: 0, y: 0 });
    setShowDetails(false);
  };

  const portfolioItems: PortfolioItem[] = [
    {
      id: 1,
      category: "social",
      title: "MITVA Jewels — Instagram Grid",
      client: "Mitva Luxury",
      tag: "Social Media Grid",
      image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=900&auto=format&fit=crop",
      aspect: "tall",
      description: "Structured 9-grid high fashion diamond collection feed with synchronized color palettes and seasonal campaign banners.",
    },
    {
      id: 2,
      category: "product",
      title: "Solitaire Diamond Ring Shoot",
      client: "KalaKriti Macro Studio",
      tag: "Product Shoot",
      image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=900&auto=format&fit=crop",
      aspect: "wide",
      description: "Studio macro-lighting highlighting the prong settings, facet sparkle, and luxury reflections on platinum bands.",
    },
    {
      id: 3,
      category: "model",
      title: "Royal Heritage Bridal Campaign",
      client: "Radhika Jewellers",
      tag: "Model Shoot",
      image: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=900&auto=format&fit=crop",
      aspect: "tall",
      description: "Editorial bridal photoshoot with traditional Kundan choker, intricate headpieces, and rich velvet tones.",
    },
    {
      id: 4,
      category: "product",
      title: "Emerald & Gold Choker Set",
      client: "Dialtin Luxury",
      tag: "Product Shoot",
      image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=900&auto=format&fit=crop",
      aspect: "tall",
      description: "Natural stone texture contrast shoot highlighting Colombian emerald cut clarity against deep obsidian background.",
    },
    {
      id: 5,
      category: "social",
      title: "Nature Redefined in Light Grid",
      client: "Mitva Heritage",
      tag: "Social Media Grid",
      image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=900&auto=format&fit=crop",
      aspect: "wide",
      description: "Contemporary jewelry branding on social channels linking organic flora patterns with modern lab-grown diamond sparkles.",
    },
    {
      id: 6,
      category: "model",
      title: "Vogue Contemporary Minimalist",
      client: "Aura Jewels",
      tag: "Model Shoot",
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=900&auto=format&fit=crop",
      aspect: "tall",
      description: "Sleek, high-contrast studio editorial showcasing daily-wear delicate diamond pendants and ear-cuffs.",
    },
    {
      id: 7,
      category: "product",
      title: "Rose Gold Eternity Bands",
      client: "Signature Gems",
      tag: "Product Shoot",
      image: "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?q=80&w=900&auto=format&fit=crop",
      aspect: "wide",
      description: "Prismatic light dispersion photography engineered for digital ads and e-commerce hero banners.",
    },
    {
      id: 8,
      category: "model",
      title: "Contemporary Aristocracy",
      client: "Maharani Collection",
      tag: "Model Shoot",
      image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=900&auto=format&fit=crop",
      aspect: "tall",
      description: "Dramatic high-fashion staging combining traditional Gujarati silver craft with avant-garde editorial aesthetics.",
    },
    {
      id: 9,
      category: "social",
      title: "CGI Floating Gems Campaign",
      client: "KalaKriti 3D Lab",
      tag: "Social Media Grid",
      image: "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?q=80&w=900&auto=format&fit=crop",
      aspect: "tall",
      description: "High impact 3D animation keyframes translated into a seamless storytelling carousel sequence.",
    },
  ];

  const filteredItems =
    activeTab === "all"
      ? portfolioItems
      : portfolioItems.filter((item) => item.category === activeTab);

  const selectedIndex = selectedItem
    ? filteredItems.findIndex((item) => item.id === selectedItem.id)
    : -1;

  const navigateLightbox = (direction: -1 | 1) => {
    if (filteredItems.length <= 1 || selectedIndex === -1) return;
    const nextIdx = (selectedIndex + direction + filteredItems.length) % filteredItems.length;
    setSelectedItem(filteredItems[nextIdx]);
    setZoomScale(1);
    setPan({ x: 0, y: 0 });
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!selectedItem) return;
      if (e.key === "Escape") {
        setSelectedItem(null);
        setZoomScale(1);
        setPan({ x: 0, y: 0 });
      } else if (e.key === "ArrowRight") {
        const idx = filteredItems.findIndex((item) => item.id === selectedItem.id);
        if (idx !== -1 && filteredItems.length > 1) {
          setSelectedItem(filteredItems[(idx + 1) % filteredItems.length]);
          setZoomScale(1);
          setPan({ x: 0, y: 0 });
        }
      } else if (e.key === "ArrowLeft") {
        const idx = filteredItems.findIndex((item) => item.id === selectedItem.id);
        if (idx !== -1 && filteredItems.length > 1) {
          setSelectedItem(filteredItems[(idx - 1 + filteredItems.length) % filteredItems.length]);
          setZoomScale(1);
          setPan({ x: 0, y: 0 });
        }
      } else if (e.key === "+" || e.key === "=") {
        setZoomScale((z) => Math.min(3, Number((z + 0.5).toFixed(1))));
      } else if (e.key === "-") {
        setZoomScale((z) => {
          const next = Math.max(1, Number((z - 0.5).toFixed(1)));
          if (next === 1) setPan({ x: 0, y: 0 });
          return next;
        });
      }
    };

    if (selectedItem) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedItem, filteredItems]);

  const getTouchDistance = (touches: React.TouchList) => {
    const dx = touches[0].clientX - touches[1].clientX;
    const dy = touches[0].clientY - touches[1].clientY;
    return Math.hypot(dx, dy);
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length === 2) {
      dragRef.current.active = false;
      dragRef.current.moved = true;
      pinchRef.current = {
        active: true,
        startDist: getTouchDistance(e.touches),
        startScale: zoomScale,
      };
    }
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (pinchRef.current.active && e.touches.length === 2 && pinchRef.current.startDist > 0) {
      const dist = getTouchDistance(e.touches);
      const next = Math.max(
        1,
        Math.min(3, Number((pinchRef.current.startScale * (dist / pinchRef.current.startDist)).toFixed(2)))
      );
      setZoomScale(next);
      if (next <= 1) setPan({ x: 0, y: 0 });
    }
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length < 2) {
      pinchRef.current.active = false;
    }
  };

  const handleImagePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (pinchRef.current.active) return;
    dragRef.current = {
      active: zoomScale > 1,
      moved: false,
      startX: e.clientX,
      startY: e.clientY,
      originX: pan.x,
      originY: pan.y,
    };
    if (zoomScale > 1) {
      e.currentTarget.setPointerCapture(e.pointerId);
    }
  };

  const handleImagePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active || pinchRef.current.active) return;
    const dx = e.clientX - dragRef.current.startX;
    const dy = e.clientY - dragRef.current.startY;
    if (Math.abs(dx) > 5 || Math.abs(dy) > 5) {
      dragRef.current.moved = true;
    }
    const maxOffset = (zoomScale - 1) * 260;
    setPan({
      x: Math.max(-maxOffset, Math.min(maxOffset, dragRef.current.originX + dx)),
      y: Math.max(-maxOffset, Math.min(maxOffset, dragRef.current.originY + dy)),
    });
  };

  const handleImagePointerUp = () => {
    if (pinchRef.current.active) return;
    const wasClick = !dragRef.current.moved;
    dragRef.current.active = false;
    if (wasClick) {
      if (zoomScale > 1) {
        setZoomScale(1);
        setPan({ x: 0, y: 0 });
      } else {
        setZoomScale(2);
      }
    }
  };

  return (
    <section
      id="portfolio"
      className={`py-20 sm:py-28 px-4 sm:px-8 transition-colors duration-300 ${
        isDark ? "bg-zinc-950/85 text-white" : "bg-white/90 text-zinc-900"
      }`}
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <ScrollReveal direction="up" delay={50}>
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className={`text-xs font-mono tracking-widest uppercase ${
              isDark ? "text-[#C3E41D]" : "text-[#4d7200] font-bold"
            }`}>
              Selected Works
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight font-mono mt-2 mb-4">
              OUR <span className={isDark ? "text-[#C3E41D]" : "text-[#4d7200]"}>WORK</span>
            </h2>
            <p className={`text-sm sm:text-base text-justify-clean sm:text-center max-w-xl mx-auto ${isDark ? "text-neutral-400" : "text-neutral-600"}`}>
              Explore our signature shoots across Social Media Grids, Precision Product Macro Photography, and High-Fashion Model Sets.
            </p>

            {/* Filter Tabs */}
            <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mt-8">
              {[
                { key: "all", label: "All Works" },
                { key: "social", label: "Social Media Grid" },
                { key: "product", label: "Product Shoot" },
                { key: "model", label: "Model Shoot" },
              ].map((tab) => (
                <MagneticButton key={tab.key} strength={0.25}>
                  <button
                    type="button"
                    onClick={() => setActiveTab(tab.key as any)}
                    className={`px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-mono tracking-wider transition-all duration-200 cursor-pointer ${
                      activeTab === tab.key
                        ? isDark
                          ? "bg-[#C3E41D] text-black font-bold shadow-lg shadow-[#C3E41D]/20 scale-105"
                          : "bg-[#4d7200] text-white font-bold shadow-lg shadow-[#4d7200]/25 scale-105"
                        : isDark
                        ? "bg-zinc-900 text-neutral-400 hover:text-white hover:bg-zinc-800"
                        : "bg-zinc-100 text-neutral-600 hover:text-black hover:bg-zinc-200"
                    }`}
                  >
                    {tab.label}
                  </button>
                </MagneticButton>
              ))}
            </div>
          </div>
        </ScrollReveal>

        {/* Gallery: Horizontal Swipe on Mobile, Grid on Desktop */}
        <ScrollReveal direction="up" delay={150}>
          <div>
            <div className="flex overflow-x-auto snap-x snap-mandatory no-scrollbar pt-5 pb-6 -mx-4 px-4 sm:grid sm:grid-cols-2 lg:grid-cols-3 sm:overflow-visible sm:pt-0 sm:pb-0 sm:mx-0 sm:px-0 gap-4 sm:gap-6">
              {filteredItems.map((item) => (
                <SpotlightCard
                  key={item.id}
                  isDark={isDark}
                  className={`w-[82vw] sm:w-auto flex-shrink-0 snap-center group rounded-2xl overflow-hidden cursor-pointer border transition-all duration-500 ${
                    isDark ? "bg-zinc-900/90 border-zinc-800 hover:border-[#C3E41D]/50 data-[active=true]:border-[#C3E41D]/60" : "bg-zinc-100 border-zinc-200 hover:border-black/40 data-[active=true]:border-[#4d7200]/60 shadow-sm"
                  }`}
                >
                  <div
                    role="button"
                    tabIndex={0}
                    onClick={() => openLightbox(item)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        openLightbox(item);
                      } else if (e.key === " ") {
                        e.preventDefault();
                      }
                    }}
                    onKeyUp={(e) => {
                      if (e.key === " ") {
                        openLightbox(item);
                      }
                    }}
                    aria-label={`Zoom and view ${item.title} by ${item.client}`}
                    className="relative w-full h-full text-left block cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C3E41D]"
                  >
                    {/* Image Container */}
                    <div className="aspect-[4/5] w-full overflow-hidden bg-zinc-800 relative">
                      <img
                        src={item.image}
                        alt={`${item.title} — ${item.client} creative photography and branding showcase by KalaKriti`}
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110 group-data-[active=true]:scale-105"
                        loading="lazy"
                      />

                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-60 group-hover:opacity-90 group-data-[active=true]:opacity-90 transition-opacity duration-300" />

                      {/* Tag Badge */}
                      <div className="absolute top-4 left-4 z-10">
                        <span className="inline-block text-[10px] font-mono font-bold uppercase tracking-wider bg-zinc-950/90 text-[#C3E41D] px-3 py-1 rounded-full border border-[#C3E41D]/40 backdrop-blur-md shadow-md">
                          {item.tag}
                        </span>
                      </div>

                      {/* Hover / Mobile-Active Zoom Icon */}
                      <div className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-black/60 border border-[#C3E41D]/40 backdrop-blur-md flex items-center justify-center text-[#C3E41D] opacity-0 group-hover:opacity-100 group-data-[active=true]:opacity-100 transition-all duration-300 group-hover:scale-110">
                        <ZoomIn className="w-4 h-4" aria-hidden="true" />
                      </div>

                      {/* Bottom Content */}
                      <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6 z-10 transform translate-y-2 group-hover:translate-y-0 group-data-[active=true]:translate-y-0 transition-transform duration-300">
                        <div className="text-xs font-mono text-[#C3E41D] mb-1">{item.client}</div>
                        <h3 className="text-lg sm:text-xl font-bold font-mono text-white tracking-tight leading-tight">
                          <ScrambleText text={item.title} />
                        </h3>
                        <p className="text-xs text-neutral-300 mt-2 opacity-0 group-hover:opacity-100 group-data-[active=true]:opacity-100 transition-opacity duration-300 line-clamp-2">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </SpotlightCard>
              ))}
            </div>

            {/* Mobile Swipe Hint */}
            <div className={`sm:hidden flex items-center justify-center gap-1.5 text-xs font-mono mt-3 ${
              isDark ? "text-[#C3E41D]" : "text-[#4d7200] font-semibold"
            }`}>
              <span>← Swipe portfolio items →</span>
            </div>

            {/* Portfolio Disclaimer & Concept Notice */}
            <div className={`mt-10 p-4 sm:p-6 rounded-2xl border border-dashed max-w-4xl mx-auto ${
              isDark ? "border-zinc-800 bg-zinc-900/20" : "border-zinc-300 bg-zinc-100/60"
            }`}>
              <p className={`text-xs leading-relaxed text-justify-clean ${isDark ? "text-neutral-400" : "text-neutral-600"}`}>
                <span className={`font-mono font-bold text-[11px] uppercase tracking-wider mr-1.5 ${isDark ? "text-[#C3E41D]" : "text-[#4d7200]"}`}>
                  Portfolio &amp; Concept Notice:
                </span>
                Select works featured above represent creative direction case studies, aesthetic treatments, and design explorations produced by KalaKriti using licensed royalty-free imagery from Unsplash for visual demonstration. All featured third-party brand names, logos, and trademarks belong to their respective owners.
              </p>
            </div>
          </div>
        </ScrollReveal>

        {/* Fullscreen Zoomed Photo Lightbox (portaled to document.body above navbar) */}
        {selectedItem && typeof document !== "undefined" && createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedItem.title} full screen viewer`}
            className="fixed inset-0 z-[300] bg-black/95 backdrop-blur-xl flex flex-col justify-between animate-in fade-in duration-200 select-none"
            onClick={closeLightbox}
          >
            {/* Top Lightbox Controls Bar */}
            <div
              className="relative z-30 flex items-center justify-between gap-3 px-4 sm:px-8 py-4 border-b border-white/10 bg-black/70 backdrop-blur-md"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="hidden sm:inline-block text-[11px] font-mono font-bold uppercase tracking-widest px-3 py-1 rounded-full text-[#C3E41D] bg-[#C3E41D]/10 border border-[#C3E41D]/30">
                  {selectedItem.tag}
                </span>
                <div className="min-w-0">
                  <h3 className="text-sm sm:text-base font-bold font-mono text-white truncate">
                    {selectedItem.title}
                  </h3>
                  <p className="text-[11px] font-mono text-neutral-400 truncate">
                    {selectedItem.client} • {selectedIndex + 1} / {filteredItems.length}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1.5 sm:gap-2 flex-shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    const next = Math.max(1, Number((zoomScale - 0.5).toFixed(1)));
                    setZoomScale(next);
                    if (next === 1) setPan({ x: 0, y: 0 });
                  }}
                  disabled={zoomScale <= 1}
                  aria-label="Zoom out"
                  className="p-2 rounded-full border border-white/15 bg-zinc-900/90 text-white hover:border-[#C3E41D] hover:text-[#C3E41D] disabled:opacity-35 disabled:pointer-events-none transition-colors cursor-pointer"
                >
                  <ZoomOut className="w-4 h-4" />
                </button>

                <span className="text-xs font-mono text-[#C3E41D] w-11 text-center tabular-nums">
                  {zoomScale.toFixed(1)}x
                </span>

                <button
                  type="button"
                  onClick={() => setZoomScale((z) => Math.min(3, Number((z + 0.5).toFixed(1))))}
                  disabled={zoomScale >= 3}
                  aria-label="Zoom in"
                  className="p-2 rounded-full border border-white/15 bg-zinc-900/90 text-white hover:border-[#C3E41D] hover:text-[#C3E41D] disabled:opacity-35 disabled:pointer-events-none transition-colors cursor-pointer"
                >
                  <ZoomIn className="w-4 h-4" />
                </button>

                {zoomScale > 1 && (
                  <button
                    type="button"
                    onClick={() => {
                      setZoomScale(1);
                      setPan({ x: 0, y: 0 });
                    }}
                    aria-label="Reset zoom"
                    className="p-2 rounded-full border border-white/15 bg-zinc-900/90 text-white hover:border-[#C3E41D] hover:text-[#C3E41D] transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => setShowDetails((prev) => !prev)}
                  aria-expanded={showDetails}
                  aria-label="Toggle shoot details"
                  className={`p-2 sm:px-3 sm:py-2 rounded-full border text-xs font-mono flex items-center gap-1.5 transition-colors cursor-pointer ${
                    showDetails
                      ? "border-[#C3E41D] bg-[#C3E41D] text-black font-bold"
                      : "border-white/15 bg-zinc-900/90 text-white hover:border-[#C3E41D] hover:text-[#C3E41D]"
                  }`}
                >
                  <Info className="w-4 h-4" />
                  <span className="hidden sm:inline">Details</span>
                </button>

                <button
                  type="button"
                  onClick={closeLightbox}
                  className="p-2 rounded-full border border-white/15 bg-zinc-900/90 text-white hover:border-red-400 hover:text-red-400 transition-colors cursor-pointer"
                  aria-label="Close zoomed viewer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Main Zoomable Stage */}
            <div className="relative flex-1 flex items-center justify-center overflow-hidden p-3 sm:p-8">
              {/* Prev / Next Navigation Buttons */}
              {filteredItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      navigateLightbox(-1);
                    }}
                    aria-label="Previous work photo"
                    className="absolute left-3 sm:left-6 z-30 p-3 rounded-full bg-black/75 border border-white/15 text-white hover:border-[#C3E41D] hover:text-[#C3E41D] transition-all cursor-pointer shadow-xl"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      navigateLightbox(1);
                    }}
                    aria-label="Next work photo"
                    className="absolute right-3 sm:right-6 z-30 p-3 rounded-full bg-black/75 border border-white/15 text-white hover:border-[#C3E41D] hover:text-[#C3E41D] transition-all cursor-pointer shadow-xl"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}

              {/* Click-to-Zoom, Pinch-to-Zoom & Drag-to-Pan Canvas */}
              <div
                onClick={(e) => e.stopPropagation()}
                onTouchStart={handleTouchStart}
                onTouchMove={handleTouchMove}
                onTouchEnd={handleTouchEnd}
                onPointerDown={handleImagePointerDown}
                onPointerMove={handleImagePointerMove}
                onPointerUp={handleImagePointerUp}
                onPointerCancel={() => {
                  dragRef.current.active = false;
                  pinchRef.current.active = false;
                }}
                className={`relative max-w-5xl max-h-[72vh] flex items-center justify-center rounded-2xl overflow-hidden touch-none ${
                  zoomScale > 1 ? "cursor-grab active:cursor-grabbing" : "cursor-zoom-in"
                }`}
              >
                <img
                  src={selectedItem.image.replace("w=900", "w=1600")}
                  alt={`${selectedItem.title} — ${selectedItem.client} high resolution zoomed view`}
                  draggable={false}
                  className="max-h-[72vh] w-auto max-w-full object-contain rounded-2xl shadow-[0_0_80px_rgba(0,0,0,0.9)] transition-transform duration-200 ease-out will-change-transform animate-in zoom-in-95"
                  style={{
                    transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoomScale})`,
                  }}
                />
              </div>

              {/* Optional Collapsible Details Card */}
              {showDetails && (
                <div
                  onClick={(e) => e.stopPropagation()}
                  className="absolute bottom-4 left-4 right-4 sm:left-auto sm:right-8 sm:max-w-md z-30 p-5 rounded-2xl bg-zinc-950/95 border border-zinc-800 shadow-2xl backdrop-blur-xl text-white space-y-3"
                >
                  <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#C3E41D]">
                    Shoot Overview &amp; Deliverables
                  </div>
                  <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
                    {selectedItem.description}
                  </p>
                  <ul className="text-[11px] font-mono text-[#C3E41D] space-y-1">
                    <li>• 4K Ultra-HD Master Retouching</li>
                    <li>• Color-Grading &amp; Specular Highlight Tuning</li>
                    <li>• Multi-Channel Aspect Ratio Outputs</li>
                  </ul>
                </div>
              )}
            </div>

            {/* Bottom Caption & Action Bar */}
            <div
              className="relative z-30 px-4 sm:px-8 py-3.5 border-t border-white/10 bg-black/75 backdrop-blur-md flex flex-col sm:flex-row items-center justify-between gap-3"
              onClick={(e) => e.stopPropagation()}
            >
              <p className="text-xs font-mono text-neutral-400 text-center sm:text-left">
                {zoomScale > 1
                  ? "Drag photo to pan • Click to reset 1x"
                  : "Click photo to magnify 2x • Use ← / → arrows or + / - keys"}
              </p>
              <a
                href="#contact"
                onClick={closeLightbox}
                className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#C3E41D] text-black hover:bg-[#d5f438] font-mono font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer"
              >
                Book Similar Shoot
              </a>
            </div>
          </div>,
          document.body
        )}
      </div>
    </section>
  );
};
