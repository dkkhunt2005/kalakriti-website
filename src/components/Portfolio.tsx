import { useState, useEffect, useRef, useMemo } from "react";
import { createPortal } from "react-dom";
import {
  X,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
  Info,
  Play,
  Film,
  Sparkles,
  ArrowRight,
  ChevronDown,
  Layers,
} from "lucide-react";
import { ScrollReveal } from "./ScrollReveal";
import { MagneticButton } from "./MagneticButton";
import { SpotlightCard } from "./SpotlightCard";
import { ScrambleText } from "./ScrambleText";
import MorphSlider, { type MorphSlideItem } from "./MorphSlider";

interface PortfolioItem {
  id: number;
  category: "films" | "branding" | "social" | "product";
  mediaType: "image" | "video";
  title: string;
  client: string;
  tag: string;
  image: string;
  slides?: MorphSlideItem[];
  videoUrl?: string;
  duration?: string;
  aspect: "tall" | "wide" | "reel" | "film";
  description: string;
  deliverables?: string[];
}

interface PortfolioProps {
  isDark: boolean;
}

export const Portfolio: React.FC<PortfolioProps> = ({ isDark }) => {
  const [activeTab, setActiveTab] = useState<
    "all" | "films" | "branding" | "social" | "product"
  >("all");
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);
  const [showreelIndex, setShowreelIndex] = useState(0);
  const [showAllPhotos, setShowAllPhotos] = useState(false);
  const [modalViewMode, setModalViewMode] = useState<"morph" | "zoom">("morph");
  const [modalStartSlide, setModalStartSlide] = useState(0);
  const [modalSlideIndex, setModalSlideIndex] = useState(0);
  const [zoomScale, setZoomScale] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [showDetails, setShowDetails] = useState(false);

  const videoRef = useRef<HTMLVideoElement>(null);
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

  const openLightbox = (item: PortfolioItem, initialSlide = 0) => {
    setSelectedItem(item);
    setModalStartSlide(initialSlide);
    setModalSlideIndex(initialSlide);
    setModalViewMode("morph");
    setZoomScale(1);
    setPan({ x: 0, y: 0 });
    setShowDetails(false);
  };

  const closeLightbox = () => {
    if (videoRef.current) {
      videoRef.current.pause();
    }
    setSelectedItem(null);
    setModalStartSlide(0);
    setModalSlideIndex(0);
    setModalViewMode("morph");
    setZoomScale(1);
    setPan({ x: 0, y: 0 });
    setShowDetails(false);
  };

  const portfolioItems: PortfolioItem[] = useMemo(
    () => [
      {
        id: 10,
        category: "films",
        mediaType: "video",
        title: "Khodaldham Masala — AI Commercial Reel",
        client: "Khodaldham Spices • AI Production",
        tag: "AI Video Reel • 9:16",
        image: "/videos/posters/k2-ai-reel.jpg",
        videoUrl: "/videos/k2-ai-reel.mp4",
        duration: "0:18",
        aspect: "reel",
        description:
          "High-energy vertical 9:16 AI commercial reel blending street-food steam realism, flame lighting, and retail spice pouch integration for social reels and paid mobile ads.",
        deliverables: [
          "9:16 Vertical Reel Master (H.264 HD)",
          "AI Visual Direction & Food Steam FX",
          "Product Pack Composite & Color Grade",
        ],
      },
      {
        id: 11,
        category: "films",
        mediaType: "video",
        title: "Lacoste — Rainforest AI Concept Film",
        client: "AI Concept Spec Ad • A Film by KalaKriti",
        tag: "AI Spec Film • 16:9",
        image: "/videos/posters/lacoste-concept-film.jpg",
        videoUrl: "/videos/lacoste-concept-film.mp4",
        duration: "0:55",
        aspect: "film",
        description:
          "Uncommissioned AI-directed commercial spec film crafted by KalaKriti in misty tropical rainforest cinematography with volumetric god-rays and luxury brand pacing.",
        deliverables: [
          "16:9 Cinema Widescreen Master",
          "AI Cinematography & Foley Soundscape",
          "Custom Opening Title & Luxury Grade",
        ],
      },
      {
        id: 12,
        category: "films",
        mediaType: "video",
        title: "Nike — Arctic Summit AI Concept Film",
        client: "AI Concept Spec Ad • A Film by KalaKriti",
        tag: "AI Spec Film • 16:9",
        image: "/videos/posters/nike-concept-film.jpg",
        videoUrl: "/videos/nike-concept-film.mp4",
        duration: "0:48",
        aspect: "film",
        description:
          "High-intensity sub-zero alpine AI commercial concept exploring atmospheric storm lighting, kinetic athletic pacing, and dramatic widescreen storytelling.",
        deliverables: [
          "16:9 Cinema Widescreen Master",
          "Atmospheric VFX & Sound Design",
          "Commercial Edit & Broadcast Mix",
        ],
      },
      {
        id: 13,
        category: "films",
        mediaType: "video",
        title: "Panthera — Jungle AI Commercial",
        client: "KalaKriti Film Studio • AI Showreel",
        tag: "Brand Film • 16:9",
        image: "/videos/posters/ad-2-brand-film.jpg",
        videoUrl: "/videos/ad-2-brand-film.mp4",
        duration: "1:02",
        aspect: "film",
        description:
          "Photorealistic wildlife-inspired AI brand film featuring backlit rainforest foliage, fluid creature motion, and rich golden emerald color grading.",
        deliverables: [
          "16:9 Full Commercial Cut (1:02)",
          "ACEScc Luxury Gold & Emerald Grade",
          "Multi-Platform Broadcast Delivery",
        ],
      },
      {
        id: 14,
        category: "branding",
        mediaType: "image",
        title: "ARPITA CHS Ltd — Company Profile Design",
        client: "Amar Group • Real Estate Mumbai",
        tag: "Branding & Profile",
        image: "/photos/arpita/1.jpg",
        slides: [
          { image: "/photos/arpita/1.jpg", caption: "Company Profile Cover & Seal" },
          { image: "/photos/arpita/2.jpg", caption: "A Legacy of Trust — Brand Story" },
          { image: "/photos/arpita/3.jpg", caption: "Architectural Spread 03" },
          { image: "/photos/arpita/4.jpg", caption: "Architectural Spread 04" },
          { image: "/photos/arpita/5.jpg", caption: "Outdoor Site Branding & Configurations" },
          { image: "/photos/arpita/6.jpg", caption: "Luxury Interior Presentation" },
          { image: "/photos/arpita/7.jpg", caption: "Corporate Brochure Spread" },
          { image: "/photos/arpita/8.jpg", caption: "Back Cover & Contact Suite" },
        ],
        aspect: "tall",
        description:
          "Complete luxury company profile book, gold-foil corporate crest, residential brochure spreads, and outdoor site branding crafted for Amar Group's Arpita CHS Ltd, Mumbai.",
        deliverables: [
          "Company Profile Book & Brochure Design",
          "Gold Emblem & Corporate Visual Identity",
          "Outdoor Hoarding & Residential Display Collateral",
        ],
      },
      {
        id: 15,
        category: "social",
        mediaType: "image",
        title: "FewMore.in — Social Media Profile Design",
        client: "FewMore Skincare • KalaKriti Studio",
        tag: "Social Media Design",
        image: "/photos/few-more/1.jpg",
        slides: [
          { image: "/photos/few-more/1.jpg", caption: "Clear & Glow Hero Campaign" },
          { image: "/photos/few-more/2.jpg", caption: "Instagram Profile Grid Makeover" },
          { image: "/photos/few-more/3.jpg", caption: "Skincare Creative Frame 03" },
          { image: "/photos/few-more/4.jpg", caption: "Skincare Creative Frame 04" },
          { image: "/photos/few-more/5.jpg", caption: "Radiant Clarity Texture Post" },
          { image: "/photos/few-more/6.jpg", caption: "Product Benefits Carousel Slide" },
          { image: "/photos/few-more/7.jpg", caption: "Ingredient Story & Feed Grid" },
        ],
        aspect: "tall",
        description:
          "End-to-end Instagram profile design, cohesive skincare feed grid, active ingredient storytelling carousels, and vibrant product showcase creatives for FewMore Clear & Glow Face Wash.",
        deliverables: [
          "Instagram Profile Layout & 9-Grid System",
          "Skincare Product Manipulation & Hero Renders",
          "Educational Ingredient & Routine Carousels",
        ],
      },
      {
        id: 16,
        category: "branding",
        mediaType: "image",
        title: "Khodaldham Masala — Packaging & Social Suite",
        client: "Khodaldham Spices • KalaKriti Studio",
        tag: "Packaging & Brand Identity",
        image: "/photos/khodaldham-masala/1.jpg",
        slides: [
          { image: "/photos/khodaldham-masala/1.jpg", caption: "Retail Packaging Lineup & Social Grid" },
          { image: "/photos/khodaldham-masala/2.jpg", caption: "Culinary Brand Creative 02" },
          { image: "/photos/khodaldham-masala/3.jpg", caption: "Spice Mix Campaign Post 03" },
          { image: "/photos/khodaldham-masala/4.jpg", caption: "Brand Storytelling Slide 04" },
          { image: "/photos/khodaldham-masala/5.jpg", caption: "Hero Dish & Packshot Composition 05" },
          { image: "/photos/khodaldham-masala/6.jpg", caption: "Product Display Spread 06" },
          { image: "/photos/khodaldham-masala/7.jpg", caption: "Festive & Retail Collateral 07" },
        ],
        aspect: "tall",
        description:
          "360° FMCG branding, retail masala pouch packaging suite, 3D product staging, and authentic Indian culinary social campaigns for Khodaldham Masala.",
        deliverables: [
          "Retail Pouch Packaging & Print System",
          "3D Product Mockups & Social Grid Architecture",
          "Thematic Food & Spice Campaign Creatives",
        ],
      },
      {
        id: 17,
        category: "social",
        mediaType: "image",
        title: "Beast Bites — Fitness & Festive Campaign",
        client: "Beast Bites Nutrition • KalaKriti Studio",
        tag: "Social Media Design",
        image: "/photos/beast-bites/1.jpg",
        slides: [
          { image: "/photos/beast-bites/1.jpg", caption: "Navratri Fuel Your Garba Grid" },
          { image: "/photos/beast-bites/2.jpg", caption: "Festive Sports Nutrition Post 02" },
          { image: "/photos/beast-bites/3.jpg", caption: "Peanut Butter & Oats Hero 03" },
          { image: "/photos/beast-bites/4.jpg", caption: "Protein Bar Visual Campaign 04" },
          { image: "/photos/beast-bites/5.jpg", caption: "Garba Launch Reveal Creative 05" },
          { image: "/photos/beast-bites/6.jpg", caption: "Nutrition Campaign Carousel 06" },
          { image: "/photos/beast-bites/7.jpg", caption: "Festive Brand Showcase 07" },
        ],
        aspect: "tall",
        description:
          "High-energy social media campaign creatives blending festive Gujarat Garba storytelling with protein bars, rolled oats, and dark chocolate peanut butter visuals.",
        deliverables: [
          "Festive Co-Branded Social Campaigns",
          "3D Product Hero Renders & Key Visuals",
          "Instagram Grid Architecture & Reveal Creatives",
        ],
      },
      {
        id: 18,
        category: "product",
        mediaType: "image",
        title: "Craft Beverage & Cafe Studio Shoot",
        client: "KalaKriti Product Studio",
        tag: "Product & Beverage Shoot",
        image: "/photos/cafe-shoot/4.jpg",
        slides: [
          { image: "/photos/cafe-shoot/4.jpg", caption: "Citrus Mint Cooler Editorial" },
          { image: "/photos/cafe-shoot/5.jpg", caption: "Artisan Beverage Frame 02" },
          { image: "/photos/cafe-shoot/6.jpg", caption: "Studio Mixology Lighting 03" },
          { image: "/photos/cafe-shoot/7.jpg", caption: "Refreshing Serve Staging 04" },
          { image: "/photos/cafe-shoot/8.jpg", caption: "Iced Rosemary Citrus Pour" },
          { image: "/photos/cafe-shoot/9.jpg", caption: "Minimalist Menu Key Visual 06" },
          { image: "/photos/cafe-shoot/10.jpg", caption: "Tabletop Sunlight Study 07" },
          { image: "/photos/cafe-shoot/11.jpg", caption: "Signature Drink Hero Finale" },
        ],
        aspect: "tall",
        description:
          "Sunlit minimalist tabletop photography series capturing vibrant artisanal cocktails, citrus highlights, and crisp hospitality styling for cafe menus and digital ads.",
        deliverables: [
          "High-Resolution Tabletop Beverage Photography",
          "Sunlight Caustics & Color-Calibrated Retouching",
          "Menu & Social Carousel Formats",
        ],
      },
    ],
    []
  );

  const filteredItems = useMemo(
    () =>
      activeTab === "all"
        ? portfolioItems
        : portfolioItems.filter((item) => item.category === activeTab),
    [activeTab, portfolioItems]
  );

  const filmItems = useMemo(
    () => filteredItems.filter((item) => item.category === "films"),
    [filteredItems]
  );
  const reelFilm = useMemo(
    () => filmItems.find((item) => item.aspect === "reel") ?? null,
    [filmItems]
  );
  const widescreenFilms = useMemo(
    () => filmItems.filter((item) => item.aspect === "film"),
    [filmItems]
  );
  const photoItems = useMemo(
    () => filteredItems.filter((item) => item.category !== "films"),
    [filteredItems]
  );
  const displayedPhotoItems = useMemo(() => {
    if (activeTab !== "all" || showAllPhotos) return photoItems;
    // Show 3 signature KalaKriti client campaigns across Branding, Social, and Product Shoot in "All Works"
    const highlightIds = [14, 15, 18];
    return photoItems.filter((item) => highlightIds.includes(item.id));
  }, [activeTab, showAllPhotos, photoItems]);
  const activeShowreel = filmItems[showreelIndex] ?? filmItems[0] ?? null;

  const activeModalSlides: MorphSlideItem[] = useMemo(() => {
    if (!selectedItem || selectedItem.mediaType !== "image") return [];
    return selectedItem.slides && selectedItem.slides.length > 0
      ? selectedItem.slides
      : [{ image: selectedItem.image, caption: selectedItem.title }];
  }, [selectedItem]);

  const activeZoomSlide =
    activeModalSlides[modalSlideIndex] ?? activeModalSlides[0] ?? null;

  const selectedIndex = selectedItem
    ? filteredItems.findIndex((item) => item.id === selectedItem.id)
    : -1;

  const navigateLightbox = (direction: -1 | 1) => {
    if (filteredItems.length <= 1 || selectedIndex === -1) return;
    if (videoRef.current) {
      videoRef.current.pause();
    }
    const nextIdx = (selectedIndex + direction + filteredItems.length) % filteredItems.length;
    const nextItem = filteredItems[nextIdx];
    setSelectedItem(nextItem);
    setModalStartSlide(0);
    setModalSlideIndex(0);
    setModalViewMode("morph");
    setZoomScale(1);
    setPan({ x: 0, y: 0 });
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!selectedItem) return;
      if (e.key === "Escape") {
        setSelectedItem(null);
        setModalStartSlide(0);
        setModalSlideIndex(0);
        setModalViewMode("morph");
        setZoomScale(1);
        setPan({ x: 0, y: 0 });
      } else if (e.key === "ArrowRight") {
        if (
          e.target instanceof HTMLElement &&
          e.target.closest(".morph-slider-stage")
        ) {
          return;
        }
        const idx = filteredItems.findIndex((item) => item.id === selectedItem.id);
        if (idx !== -1 && filteredItems.length > 1) {
          const nextItem = filteredItems[(idx + 1) % filteredItems.length];
          setSelectedItem(nextItem);
          setModalStartSlide(0);
          setModalSlideIndex(0);
          setModalViewMode("morph");
          setZoomScale(1);
          setPan({ x: 0, y: 0 });
        }
      } else if (e.key === "ArrowLeft") {
        if (
          e.target instanceof HTMLElement &&
          e.target.closest(".morph-slider-stage")
        ) {
          return;
        }
        const idx = filteredItems.findIndex((item) => item.id === selectedItem.id);
        if (idx !== -1 && filteredItems.length > 1) {
          const nextItem =
            filteredItems[(idx - 1 + filteredItems.length) % filteredItems.length];
          setSelectedItem(nextItem);
          setModalStartSlide(0);
          setModalSlideIndex(0);
          setModalViewMode("morph");
          setZoomScale(1);
          setPan({ x: 0, y: 0 });
        }
      } else if (
        selectedItem.mediaType === "image" &&
        modalViewMode === "zoom" &&
        (e.key === "+" || e.key === "=")
      ) {
        setZoomScale((z) => Math.min(3, Number((z + 0.5).toFixed(1))));
      } else if (
        selectedItem.mediaType === "image" &&
        modalViewMode === "zoom" &&
        e.key === "-"
      ) {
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
  }, [selectedItem, filteredItems, modalViewMode]);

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
        Math.min(
          3,
          Number((pinchRef.current.startScale * (dist / pinchRef.current.startDist)).toFixed(2))
        )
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

  const renderVideoCard = (
    item: PortfolioItem,
    isReel: boolean,
    wrapperClassName: string
  ) => (
    <SpotlightCard
      key={item.id}
      isDark={isDark}
      className={`${wrapperClassName} group rounded-2xl overflow-hidden cursor-pointer border transition-all duration-500 ${
        isDark
          ? "bg-zinc-950/95 border-zinc-800 hover:border-[#C3E41D]/60 data-[active=true]:border-[#C3E41D]/60"
          : "bg-zinc-950 border-zinc-300 hover:border-[#4d7200]/70 data-[active=true]:border-[#4d7200]/70 shadow-md"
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
        aria-label={`Play ${item.title} (${item.duration ?? "HD"})`}
        className="relative w-full h-full text-left flex flex-col cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C3E41D]"
      >
        {/* Media Stage (exact 9:16 for Reel, 16:9 for Widescreen Film) */}
        <div
          className={`w-full overflow-hidden bg-black relative flex-shrink-0 ${
            isReel ? "aspect-[9/16]" : "aspect-video"
          }`}
        >
          <img
            src={item.image}
            alt={`${item.title} — ${item.client} video poster`}
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 group-data-[active=true]:scale-105"
            loading="lazy"
          />

          <div
            className={`absolute inset-0 transition-opacity duration-300 ${
              isReel
                ? "bg-gradient-to-t from-black/75 via-transparent to-black/35 opacity-70 group-hover:opacity-85"
                : "bg-gradient-to-t from-black/80 via-black/15 to-black/40 opacity-75 group-hover:opacity-90"
            }`}
          />

          {/* Top Badges: Category Tag + Duration */}
          <div className="absolute top-3.5 left-3.5 right-3.5 z-10 flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-[10px] font-mono font-bold uppercase tracking-wider bg-zinc-950/90 text-[#C3E41D] px-2.5 py-1 rounded-full border border-[#C3E41D]/40 backdrop-blur-md">
              <Film className="w-3 h-3" aria-hidden="true" />
              <span>{item.tag}</span>
            </span>

            {item.duration && (
              <span className="text-[10px] font-mono font-bold tabular-nums bg-black/80 text-white px-2.5 py-1 rounded-full border border-white/15 backdrop-blur-md">
                {item.duration}
              </span>
            )}
          </div>

          {/* Play Trigger: Corner Pill on 16:9 (keeps center titles clear), Center Trigger on 9:16 Reel */}
          {isReel ? (
            <div className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none">
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-black/75 border-2 border-[#C3E41D] text-[#C3E41D] flex items-center justify-center shadow-[0_0_30px_rgba(195,228,29,0.45)] backdrop-blur-md transition-all duration-300 group-hover:scale-110 group-hover:bg-[#C3E41D] group-hover:text-black group-data-[active=true]:scale-105">
                <Play className="w-6 h-6 sm:w-7 sm:h-7 fill-current translate-x-0.5" aria-hidden="true" />
              </div>
            </div>
          ) : (
            <div className="absolute bottom-3.5 right-3.5 z-10 pointer-events-none">
              <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-black/85 border border-[#C3E41D]/60 text-[#C3E41D] text-[11px] font-mono font-bold uppercase tracking-wider shadow-[0_0_24px_rgba(195,228,29,0.28)] backdrop-blur-md transition-all duration-300 group-hover:bg-[#C3E41D] group-hover:text-black group-hover:scale-105">
                <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                <span>Play Film</span>
              </div>
            </div>
          )}
        </div>

        {/* Dedicated Compact Metadata Footer */}
        <div className="p-4 sm:p-5 bg-zinc-950 border-t border-zinc-800/80 flex-1 flex flex-col justify-start gap-2">
          <div>
            <div className="text-[11px] font-mono text-[#C3E41D] mb-1">{item.client}</div>
            <h3 className="text-base sm:text-lg font-bold font-mono text-white tracking-tight leading-snug">
              <ScrambleText text={item.title} />
            </h3>
          </div>

          <p className="text-xs text-neutral-400 line-clamp-2 leading-relaxed">
            {item.description}
          </p>

          {isReel && item.deliverables && (
            <div className="hidden sm:flex flex-col gap-2 pt-3 mt-auto border-t border-zinc-800/70">
              <ul className="text-[11px] font-mono text-neutral-300 space-y-1">
                {item.deliverables.map((line) => (
                  <li key={line} className="flex items-center gap-1.5">
                    <span className="text-[#C3E41D]" aria-hidden="true">•</span>
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold uppercase tracking-wider text-[#C3E41D] pt-1 group-hover:translate-x-1 transition-transform">
                <Play className="w-3 h-3 fill-current" aria-hidden="true" />
                <span>Launch 9:16 Vertical Reel Player</span>
              </span>
            </div>
          )}
        </div>
      </div>
    </SpotlightCard>
  );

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
            <span
              className={`text-xs font-mono tracking-widest uppercase ${
                isDark ? "text-[#C3E41D]" : "text-[#4d7200] font-bold"
              }`}
            >
              Selected Works
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight font-mono mt-2 mb-4">
              OUR <span className={isDark ? "text-[#C3E41D]" : "text-[#4d7200]"}>WORK</span>
            </h2>
            <p
              className={`text-sm sm:text-base text-justify-clean sm:text-center max-w-xl mx-auto ${
                isDark ? "text-neutral-400" : "text-neutral-600"
              }`}
            >
              Explore our AI commercial reels, cinema brand films, curated social media grids, macro jewelry shoots, and editorial lookbooks.
            </p>

            {/* Filter Tabs */}
            <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mt-8">
              {[
                { key: "all", label: "All Works" },
                { key: "films", label: "Brand Films & AI Ads" },
                { key: "branding", label: "Branding & Packaging" },
                { key: "social", label: "Social Media Design" },
                { key: "product", label: "Product & Beverage Shoot" },
              ].map((tab) => (
                <MagneticButton key={tab.key} strength={0.25}>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveTab(
                        tab.key as "all" | "films" | "branding" | "social" | "product"
                      )
                    }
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

        {/* Compact Cinema Showreel Stage (in "All Works" overview — avoids cluttering page with 4 huge video cards + 9 photo cards) */}
        {activeTab === "all" && activeShowreel && (
          <ScrollReveal direction="up" delay={100}>
            <div className="mb-12">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <div className="flex items-center gap-2.5">
                  <Sparkles
                    className={`w-4 h-4 ${isDark ? "text-[#C3E41D]" : "text-[#4d7200]"}`}
                    aria-hidden="true"
                  />
                  <h3 className="text-sm sm:text-base font-mono font-bold uppercase tracking-wider">
                    Featured Cinema &amp; AI Showreel
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveTab("films")}
                  className={`inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider hover:underline cursor-pointer ${
                    isDark ? "text-[#C3E41D]" : "text-[#4d7200]"
                  }`}
                >
                  <span>Explore All 4 Films Grid</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>

              <div
                className={`rounded-3xl border overflow-hidden p-4 sm:p-6 transition-colors ${
                  isDark
                    ? "bg-[#080a0f] border-zinc-800/90 shadow-2xl shadow-black/60"
                    : "bg-zinc-950 border-zinc-300 shadow-xl text-white"
                }`}
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-center">
                  {/* Left: Unified 16:9 Cinema Stage Preview (frames 9:16 reels cleanly centered too) */}
                  <div className="lg:col-span-7">
                    <div
                      role="button"
                      tabIndex={0}
                      onClick={() => openLightbox(activeShowreel)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          openLightbox(activeShowreel);
                        } else if (e.key === " ") {
                          e.preventDefault();
                        }
                      }}
                      onKeyUp={(e) => {
                        if (e.key === " ") {
                          openLightbox(activeShowreel);
                        }
                      }}
                      aria-label={`Play ${activeShowreel.title}`}
                      className="group relative aspect-video w-full rounded-2xl overflow-hidden bg-black border border-zinc-800 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C3E41D]"
                    >
                      <img
                        src={activeShowreel.image}
                        alt={`${activeShowreel.title} — ${activeShowreel.client} preview`}
                        className={`w-full h-full transition-transform duration-700 group-hover:scale-105 ${
                          activeShowreel.aspect === "reel" ? "object-contain bg-zinc-950" : "object-cover"
                        }`}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-black/35" />

                      {/* Top Stage Badges */}
                      <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 text-[10px] font-mono font-bold uppercase tracking-wider bg-zinc-950/90 text-[#C3E41D] px-2.5 py-1 rounded-full border border-[#C3E41D]/40 backdrop-blur-md">
                          <Film className="w-3 h-3" aria-hidden="true" />
                          <span>{activeShowreel.tag}</span>
                        </span>
                        {activeShowreel.duration && (
                          <span className="text-[10px] font-mono font-bold tabular-nums bg-black/85 text-white px-2.5 py-1 rounded-full border border-white/15">
                            {activeShowreel.duration}
                          </span>
                        )}
                      </div>

                      {/* Bottom Bar with Title + Corner Play CTA */}
                      <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-end justify-between gap-3">
                        <div className="min-w-0">
                          <div className="text-[11px] font-mono text-[#C3E41D] truncate">
                            {activeShowreel.client}
                          </div>
                          <div className="text-sm sm:text-lg font-bold font-mono text-white truncate">
                            {activeShowreel.title}
                          </div>
                        </div>

                        <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#C3E41D] text-black font-mono font-bold text-[11px] uppercase tracking-wider flex-shrink-0 shadow-lg transition-transform duration-300 group-hover:scale-105">
                          <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                          <span>Play</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Right: Clean Playlist Switcher (01–04) */}
                  <div className="lg:col-span-5 flex flex-col justify-between gap-4">
                    <div>
                      <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#C3E41D] font-bold mb-1">
                        Brand Films Playlist ({filmItems.length})
                      </div>
                      <p className="text-xs text-neutral-400">
                        Select any commercial below to preview or open in full Cinema Mode.
                      </p>
                    </div>

                    <div className="space-y-2">
                      {filmItems.map((film, idx) => {
                        const isSelected = idx === showreelIndex;
                        return (
                          <button
                            key={film.id}
                            type="button"
                            onClick={() => setShowreelIndex(idx)}
                            onDoubleClick={() => openLightbox(film)}
                            className={`w-full text-left p-3 rounded-xl border transition-all flex items-center justify-between gap-3 cursor-pointer ${
                              isSelected
                                ? "bg-[#C3E41D]/12 border-[#C3E41D]/60 text-white"
                                : "bg-zinc-900/60 border-zinc-800/80 text-neutral-300 hover:border-zinc-700 hover:text-white"
                            }`}
                          >
                            <div className="flex items-center gap-3 min-w-0">
                              <span
                                className={`text-xs font-mono font-bold tabular-nums ${
                                  isSelected ? "text-[#C3E41D]" : "text-neutral-500"
                                }`}
                              >
                                {String(idx + 1).padStart(2, "0")}
                              </span>
                              <div className="min-w-0">
                                <div className="text-xs sm:text-sm font-mono font-bold truncate">
                                  {film.title}
                                </div>
                                <div className="text-[11px] text-neutral-400 truncate">
                                  {film.tag}
                                </div>
                              </div>
                            </div>
                            <span className="text-[11px] font-mono text-neutral-400 tabular-nums flex-shrink-0">
                              {film.duration}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    <div className="flex items-center gap-2.5 pt-1">
                      <button
                        type="button"
                        onClick={() => openLightbox(activeShowreel)}
                        className="flex-1 py-2.5 px-4 rounded-xl bg-[#C3E41D] hover:bg-[#d5f438] text-black font-mono font-bold text-xs uppercase tracking-wider inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                      >
                        <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                        <span>Watch Full Film</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setActiveTab("films")}
                        className="py-2.5 px-4 rounded-xl border border-zinc-700 text-neutral-200 hover:border-[#C3E41D] hover:text-[#C3E41D] font-mono font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer"
                      >
                        All 4
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        )}

        {/* Full Dedicated Cinema Grid (Only when "Brand Films & AI Ads" tab is active) */}
        {activeTab === "films" && filmItems.length > 0 && (
          <ScrollReveal direction="up" delay={100}>
            <div className="mb-14">
              <div className="flex items-center justify-between gap-4 mb-5">
                <div className="flex items-center gap-2.5">
                  <Sparkles
                    className={`w-4 h-4 ${isDark ? "text-[#C3E41D]" : "text-[#4d7200]"}`}
                    aria-hidden="true"
                  />
                  <h3 className="text-sm sm:text-base font-mono font-bold uppercase tracking-wider">
                    Brand Films &amp; AI Commercials
                  </h3>
                </div>
                <span
                  className={`text-[11px] font-mono ${
                    isDark ? "text-neutral-400" : "text-neutral-600"
                  }`}
                >
                  Tap any film to launch cinema player
                </span>
              </div>

              {/* Mobile: Featured 9:16 Reel + Dedicated 16:9 Widescreen Swipe Carousel (Zero height stretching) */}
              <div className="sm:hidden space-y-6">
                {reelFilm && (
                  <div className="max-w-[300px] mx-auto">
                    {renderVideoCard(reelFilm, true, "w-full")}
                  </div>
                )}

                <div>
                  <div className="flex overflow-x-auto snap-x snap-mandatory no-scrollbar pt-3 pb-4 -mx-4 px-4 gap-4 items-stretch">
                    {widescreenFilms.map((item) =>
                      renderVideoCard(item, false, "w-[86vw] flex-shrink-0 snap-center")
                    )}
                  </div>
                  <div
                    className={`flex items-center justify-center gap-1.5 text-xs font-mono mt-1 ${
                      isDark ? "text-[#C3E41D]" : "text-[#4d7200] font-semibold"
                    }`}
                  >
                    <span>← Swipe 3 widescreen brand films →</span>
                  </div>
                </div>
              </div>

              {/* Desktop / Tablet Cinema Grid: K2 Vertical Reel (9:16) + 3 Widescreen 16:9 Films */}
              <div className="hidden sm:grid sm:grid-cols-12 gap-6 items-stretch">
                {reelFilm && (
                  <div className="sm:col-span-5 lg:col-span-4 flex flex-col">
                    {renderVideoCard(reelFilm, true, "h-full")}
                  </div>
                )}

                <div className="sm:col-span-7 lg:col-span-8 grid grid-cols-1 lg:grid-cols-2 gap-6 content-between">
                  {widescreenFilms.map((item, idx) =>
                    renderVideoCard(
                      item,
                      false,
                      idx === 0 ? "lg:col-span-2" : ""
                    )
                  )}
                </div>
              </div>
            </div>
          </ScrollReveal>
        )}

        {/* Showcase Block 2: Clean Cover Grid (Tap any cover to zoom into 6–7 Melt Morph Slides) */}
        {displayedPhotoItems.length > 0 && (
          <ScrollReveal direction="up" delay={150}>
            <div>
              {activeTab === "all" && (
                <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                  <div className="flex items-center gap-2.5">
                    <Layers
                      className={`w-4 h-4 ${isDark ? "text-[#C3E41D]" : "text-[#4d7200]"}`}
                      aria-hidden="true"
                    />
                    <h3 className="text-sm sm:text-base font-mono font-bold uppercase tracking-wider">
                      Branding, Social &amp; Shoot Campaigns
                    </h3>
                  </div>
                  <span
                    className={`text-[11px] font-mono ${
                      isDark ? "text-neutral-400" : "text-neutral-600"
                    }`}
                  >
                    Tap any cover to open slides
                  </span>
                </div>
              )}

              <div className="flex overflow-x-auto snap-x snap-mandatory no-scrollbar pt-5 pb-6 -mx-4 px-4 sm:grid sm:grid-cols-2 lg:grid-cols-3 sm:overflow-visible sm:pt-0 sm:pb-0 sm:mx-0 sm:px-0 gap-4 sm:gap-6">
                {displayedPhotoItems.map((item) => {
                  const slideTotal = item.slides?.length ?? 1;
                  return (
                    <SpotlightCard
                      key={item.id}
                      isDark={isDark}
                      className={`w-[82vw] sm:w-auto flex-shrink-0 snap-center group rounded-2xl overflow-hidden cursor-pointer border transition-all duration-500 ${
                        isDark
                          ? "bg-zinc-900/90 border-zinc-800 hover:border-[#C3E41D]/50 data-[active=true]:border-[#C3E41D]/60"
                          : "bg-zinc-100 border-zinc-200 hover:border-black/40 data-[active=true]:border-[#4d7200]/60 shadow-sm"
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
                        aria-label={`Open ${slideTotal}-slide morph carousel for ${item.title} by ${item.client}`}
                        className="relative w-full h-full text-left block cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C3E41D]"
                      >
                        {/* Image Container */}
                        <div className="aspect-[4/5] w-full overflow-hidden bg-zinc-800 relative">
                          <img
                            src={item.image}
                            alt={`${item.title} — ${item.client} creative photography and branding showcase by KalaKriti`}
                            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110 group-data-[active=true]:scale-105"
                            loading="lazy"
                          />

                          <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/30 to-transparent opacity-65 group-hover:opacity-90 group-data-[active=true]:opacity-90 transition-opacity duration-300" />

                          {/* Top Left Tag Badge */}
                          <div className="absolute top-4 left-4 z-10">
                            <span className="inline-block text-[10px] font-mono font-bold uppercase tracking-wider bg-zinc-950/90 text-[#C3E41D] px-3 py-1 rounded-full border border-[#C3E41D]/40 backdrop-blur-md shadow-md">
                              {item.tag}
                            </span>
                          </div>

                          {/* Top Right Slide Count Stack Badge */}
                          <div className="absolute top-4 right-4 z-10 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/75 border border-white/20 backdrop-blur-md text-white text-[10px] font-mono font-bold">
                            <Layers className="w-3 h-3 text-[#C3E41D]" aria-hidden="true" />
                            <span>{slideTotal} Slides</span>
                          </div>

                          {/* Bottom Content */}
                          <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6 z-10 transform translate-y-2 group-hover:translate-y-0 group-data-[active=true]:translate-y-0 transition-transform duration-300">
                            <div className="text-xs font-mono text-[#C3E41D] mb-1">
                              {item.client}
                            </div>
                            <h3 className="text-lg sm:text-xl font-bold font-mono text-white tracking-tight leading-tight">
                              <ScrambleText text={item.title} />
                            </h3>
                            <p className="text-xs text-neutral-300 mt-2 opacity-0 group-hover:opacity-100 group-data-[active=true]:opacity-100 transition-opacity duration-300 line-clamp-2">
                              {item.description}
                            </p>

                            {/* Instagram-style 6–7 Slide Progress Bars */}
                            {slideTotal > 1 && (
                              <div className="flex items-center gap-1 mt-3 pt-2 border-t border-white/10">
                                {Array.from({ length: slideTotal }).map((_, slideIdx) => (
                                  <span
                                    key={slideIdx}
                                    className={`h-1 rounded-full transition-all ${
                                      slideIdx === 0
                                        ? "flex-[1.8] bg-[#C3E41D]"
                                        : "flex-1 bg-white/30"
                                    }`}
                                  />
                                ))}
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </SpotlightCard>
                  );
                })}
              </div>

              {/* Mobile Swipe Hint */}
              <div
                className={`sm:hidden flex items-center justify-center gap-1.5 text-xs font-mono mt-3 ${
                  isDark ? "text-[#C3E41D]" : "text-[#4d7200] font-semibold"
                }`}
              >
                <span>← Swipe photography works →</span>
              </div>

              {/* Clean Expand Toggle in "All Works" overview */}
              {activeTab === "all" && photoItems.length > 3 && (
                <div className="mt-7 flex justify-center">
                  <button
                    type="button"
                    onClick={() => setShowAllPhotos((prev) => !prev)}
                    className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full border text-xs font-mono font-bold uppercase tracking-wider transition-all cursor-pointer ${
                      isDark
                        ? "bg-zinc-900/80 border-zinc-700 text-[#C3E41D] hover:border-[#C3E41D] hover:bg-zinc-900"
                        : "bg-white border-zinc-300 text-[#4d7200] hover:border-[#4d7200] shadow-sm"
                    }`}
                  >
                    <span>
                      {showAllPhotos
                        ? "Show Fewer Campaigns"
                        : `View All ${photoItems.length} Campaigns & Shoots`}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-300 ${
                        showAllPhotos ? "rotate-180" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </div>
              )}
            </div>
          </ScrollReveal>
        )}

        {/* Portfolio Disclaimer & Spec Film Notice */}
        <div
          className={`mt-10 p-4 sm:p-6 rounded-2xl border border-dashed max-w-4xl mx-auto ${
            isDark ? "border-zinc-800 bg-zinc-900/20" : "border-zinc-300 bg-zinc-100/60"
          }`}
        >
          <p
            className={`text-xs leading-relaxed text-justify-clean ${
              isDark ? "text-neutral-400" : "text-neutral-600"
            }`}
          >
            <span
              className={`font-mono font-bold text-[11px] uppercase tracking-wider mr-1.5 ${
                isDark ? "text-[#C3E41D]" : "text-[#4d7200]"
              }`}
            >
              Portfolio &amp; Spec Work Notice:
            </span>
            Brand Films, Packaging, Branding &amp; Social Media commissions showcase commercial production and creative direction delivered by KalaKriti Studio. Titles marked as Concept Spec Ads are independent AI direction studies not affiliated with those third-party brands. All client and third-party brand names and trademarks belong to their respective owners.
          </p>
        </div>

        {/* Fullscreen Cinema Video Player & Zoomed Photo Lightbox */}
        {selectedItem &&
          typeof document !== "undefined" &&
          createPortal(
            <div
              role="dialog"
              aria-modal="true"
              aria-label={`${selectedItem.title} full screen viewer`}
              className="fixed inset-0 z-[300] bg-black/95 backdrop-blur-xl flex flex-col justify-between animate-in fade-in duration-200 select-none"
              onClick={closeLightbox}
            >
              {/* Top Lightbox Controls Bar */}
              <div
                className="relative z-30 flex items-center justify-between gap-3 px-4 sm:px-8 py-4 border-b border-white/10 bg-black/75 backdrop-blur-md"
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
                      {selectedItem.mediaType === "video"
                        ? `${selectedItem.client}${
                            selectedItem.duration ? ` • ${selectedItem.duration}` : ""
                          } • ${selectedIndex + 1} / ${filteredItems.length}`
                        : `Slide ${modalSlideIndex + 1} / ${activeModalSlides.length} • ${selectedItem.client}`}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 sm:gap-2 flex-shrink-0 flex-wrap justify-end">
                  {selectedItem.mediaType === "image" && modalViewMode === "morph" && (
                    <button
                      type="button"
                      onClick={() => {
                        setModalViewMode("zoom");
                        setZoomScale(1.5);
                        setPan({ x: 0, y: 0 });
                      }}
                      aria-label="Zoom current slide"
                      className="p-2 sm:px-3 sm:py-2 rounded-full border border-white/15 bg-zinc-900/90 text-white hover:border-[#C3E41D] hover:text-[#C3E41D] text-xs font-mono flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <ZoomIn className="w-4 h-4" />
                      <span className="hidden sm:inline">Zoom</span>
                    </button>
                  )}

                  {selectedItem.mediaType === "image" && modalViewMode === "zoom" && (
                    <>
                      <button
                        type="button"
                        onClick={() => {
                          setModalStartSlide(modalSlideIndex);
                          setModalViewMode("morph");
                          setZoomScale(1);
                          setPan({ x: 0, y: 0 });
                        }}
                        className="px-3 py-2 rounded-full border border-[#C3E41D]/60 bg-[#C3E41D]/15 text-[#C3E41D] hover:bg-[#C3E41D] hover:text-black text-xs font-mono font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
                      >
                        <Layers className="w-3.5 h-3.5" />
                        <span>Morph Slides</span>
                      </button>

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
                        onClick={() =>
                          setZoomScale((z) => Math.min(3, Number((z + 0.5).toFixed(1))))
                        }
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
                    </>
                  )}

                  <button
                    type="button"
                    onClick={() => setShowDetails((prev) => !prev)}
                    aria-expanded={showDetails}
                    aria-label="Toggle project details"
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
                    aria-label="Close fullscreen viewer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Main Stage (Cinema Video Player OR Zoomable Photo Canvas) */}
              <div className="relative flex-1 flex items-center justify-center overflow-hidden p-3 sm:p-8">
                {/* Prev / Next Work Arrows (Video Cinema Player only; image posts already have single MorphSlider slide arrows) */}
                {selectedItem.mediaType === "video" && filteredItems.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        navigateLightbox(-1);
                      }}
                      aria-label="Previous work item"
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
                      aria-label="Next work item"
                      className="absolute right-3 sm:right-6 z-30 p-3 rounded-full bg-black/75 border border-white/15 text-white hover:border-[#C3E41D] hover:text-[#C3E41D] transition-all cursor-pointer shadow-xl"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </>
                )}

                {selectedItem.mediaType === "video" && selectedItem.videoUrl ? (
                  <div
                    onClick={(e) => e.stopPropagation()}
                    className={`relative flex items-center justify-center rounded-2xl overflow-hidden bg-black border border-zinc-800 shadow-[0_0_90px_rgba(0,0,0,0.95)] ${
                      selectedItem.aspect === "reel"
                        ? "aspect-[9/16] h-[72vh] max-h-[72vh] w-auto max-w-[92vw]"
                        : "aspect-video w-full max-w-5xl max-h-[72vh]"
                    }`}
                  >
                    <video
                      ref={videoRef}
                      key={selectedItem.id}
                      src={selectedItem.videoUrl}
                      poster={selectedItem.image}
                      controls
                      autoPlay
                      playsInline
                      preload="auto"
                      aria-label={`${selectedItem.title} video player`}
                      className="w-full h-full object-contain bg-black"
                    />
                  </div>
                ) : modalViewMode === "morph" ? (
                  <div
                    onClick={(e) => e.stopPropagation()}
                    className="w-full max-w-4xl flex flex-col items-center gap-3 animate-in zoom-in-95 duration-200"
                  >
                    {/* Main WebGL MorphSlider Stage (Full-frame contain + zero idle blur, Melt transition only) */}
                    <div className="relative w-full max-w-3xl h-[56vh] sm:h-[66vh] rounded-2xl overflow-hidden border border-zinc-800/80 shadow-[0_0_80px_rgba(0,0,0,0.9)] bg-zinc-950">
                      <MorphSlider
                        key={selectedItem.id}
                        items={activeModalSlides}
                        startIndex={modalStartSlide}
                        targetIndex={modalSlideIndex}
                        onIndexChange={setModalSlideIndex}
                        transition="melt"
                        intensity={0.55}
                        aberration={0.3}
                        drift={0}
                        fit="contain"
                        vignette={false}
                        showCaptions={false}
                        showIndicators={false}
                        autoplay={false}
                        radius={16}
                      />
                    </div>

                    {/* Clickable 6-7 Slide Filmstrip Thumbnails */}
                    <div className="w-full flex items-center justify-center px-1">
                      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar max-w-full py-1 mx-auto">
                        {activeModalSlides.map((slide, idx) => (
                          <button
                            key={`${selectedItem.id}-thumb-${idx}`}
                            type="button"
                            onClick={() => setModalSlideIndex(idx)}
                            aria-label={`Jump to slide ${idx + 1}`}
                            className={`relative w-11 h-11 sm:w-14 sm:h-12 rounded-lg overflow-hidden flex-shrink-0 border-2 transition-all cursor-pointer ${
                              modalSlideIndex === idx
                                ? "border-[#C3E41D] scale-105 shadow-[0_0_12px_rgba(195,228,29,0.5)]"
                                : "border-white/15 opacity-55 hover:opacity-90"
                            }`}
                          >
                            <img
                              src={slide.image}
                              alt={slide.caption ?? `Slide ${idx + 1}`}
                              className="w-full h-full object-cover"
                            />
                            <span className="absolute bottom-0.5 right-1 text-[9px] font-mono font-bold text-white drop-shadow">
                              {idx + 1}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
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
                      src={(activeZoomSlide?.image ?? selectedItem.image).replace("w=900", "w=1600")}
                      alt={
                        activeZoomSlide?.caption ??
                        `${selectedItem.title} — ${selectedItem.client} high resolution zoomed view`
                      }
                      draggable={false}
                      className="max-h-[72vh] w-auto max-w-full object-contain rounded-2xl shadow-[0_0_80px_rgba(0,0,0,0.9)] transition-transform duration-200 ease-out will-change-transform animate-in zoom-in-95"
                      style={{
                        transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoomScale})`,
                      }}
                    />
                  </div>
                )}

                {/* Optional Collapsible Details Card */}
                {showDetails && (
                  <div
                    onClick={(e) => e.stopPropagation()}
                    className="absolute bottom-4 left-4 right-4 sm:left-auto sm:right-8 sm:max-w-md z-30 p-5 rounded-2xl bg-zinc-950/95 border border-zinc-800 shadow-2xl backdrop-blur-xl text-white space-y-3"
                  >
                    <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#C3E41D]">
                      {selectedItem.mediaType === "video"
                        ? "Film Overview & Production Scope"
                        : "Shoot Overview & Deliverables"}
                    </div>
                    <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed text-justify-clean">
                      {selectedItem.description}
                    </p>
                    <ul className="text-[11px] font-mono text-[#C3E41D] space-y-1">
                      {(
                        selectedItem.deliverables ?? [
                          "4K Ultra-HD Master Retouching",
                          "Color-Grading & Specular Highlight Tuning",
                          "Multi-Channel Aspect Ratio Outputs",
                        ]
                      ).map((line) => (
                        <li key={line}>• {line}</li>
                      ))}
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
                  {selectedItem.mediaType === "video"
                    ? "Cinema Player Active • Use ← / → arrows to switch films • Esc to close"
                    : modalViewMode === "morph"
                    ? "Swipe photo or tap thumbnails below • Tap zoom icon to inspect closely"
                    : zoomScale > 1
                    ? "Drag photo to pan • Click to reset 1x"
                    : "Click photo to magnify 2x • Use + / - keys or return to Slides"}
                </p>
                <a
                  href="#contact"
                  onClick={closeLightbox}
                  className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#C3E41D] text-black hover:bg-[#d5f438] font-mono font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer"
                >
                  {selectedItem.mediaType === "video"
                    ? "Commission Similar Film"
                    : "Book Similar Shoot"}
                </a>
              </div>
            </div>,
            document.body
          )}
      </div>
    </section>
  );
};
