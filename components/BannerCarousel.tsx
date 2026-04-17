"use client";

import { useState, useEffect, useCallback, useRef, memo } from "react";
import Image from "next/image";

/* Tipos */
interface Banner {
  id: number;
  src: string;
  alt: string;
}

/* Constantes */
const BANNERS: Banner[] = [
  {
    id: 1,
    src: "https://res.cloudinary.com/dbq3cuzer/image/upload/v1776302145/ban1_yxx694.jpg",
    alt: "Sistema de videovigilancia profesional para empresas",
  },
  {
    id: 2,
    src: "https://res.cloudinary.com/dbq3cuzer/image/upload/v1776302154/ban3_ohvopp.jpg",
    alt: "Control de acceso biométrico y tarjetas de proximidad",
  },
  {
    id: 3,
    src: "https://res.cloudinary.com/dbq3cuzer/image/upload/v1776302155/ban5_grzxyq.jpg",
    alt: "Rastreo satelital GPS para flotas vehiculares",
  },
  {
    id: 4,
    src: "https://res.cloudinary.com/dbq3cuzer/image/upload/v1776302283/ban6_v3lvih.jpg",
    alt: "Seguridad perimetral con cercas eléctricas y sensores",
  },
];

const AUTOPLAY_INTERVAL = 6000;
const TRANSITION_DURATION = 500;

/* Componente principal */
export default function BannerCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [isClient, setIsClient] = useState(false);

  const carouselRef = useRef<HTMLDivElement>(null);
  const autoplayRef = useRef<NodeJS.Timeout | null>(null);

  /* Detectar montaje */
  useEffect(() => {
    setIsClient(true);
  }, []);

  /* Autoplay */
  useEffect(() => {
    if (!isClient) return;

    autoplayRef.current = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % BANNERS.length);
    }, AUTOPLAY_INTERVAL);

    return () => {
      if (autoplayRef.current) clearInterval(autoplayRef.current);
    };
  }, [isClient]);

  /* Navegación */
  const goToSlide = useCallback((index: number) => {
    setCurrentIndex(index);
  }, []);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % BANNERS.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + BANNERS.length) % BANNERS.length);
  }, []);

  /* Keyboard navigation */
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") nextSlide();
      if (e.key === "ArrowLeft") prevSlide();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [nextSlide, prevSlide]);

  /* Touch/Swipe Movil */
  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    setIsDragging(true);
    setStartX(e.touches[0].pageX);
  }, []);

  const handleTouchMove = useCallback(
    (e: React.TouchEvent) => {
      if (!isDragging) return;
      const x = e.touches[0].pageX;
      const diff = x - startX;

      if (Math.abs(diff) > 50) {
        setIsDragging(false);
        if (diff > 0) prevSlide();
        else nextSlide();
      }
    },
    [isDragging, startX, nextSlide, prevSlide],
  );

  const handleTouchEnd = useCallback(() => {
    setIsDragging(false);
  }, []);

  /* Mouse drag support Desktop */
  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    setIsDragging(true);
    setStartX(e.pageX);
  }, []);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent) => {
      if (!isDragging) return;
      e.preventDefault();
      const x = e.pageX - startX;
      const diff = x * 2;

      if (Math.abs(diff) > 100) {
        setIsDragging(false);
        if (diff > 0) prevSlide();
        else nextSlide();
      }
    },
    [isDragging, startX, nextSlide, prevSlide],
  );

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  const handleMouseLeave = useCallback(() => {
    setIsDragging(false);
  }, []);

  return (
    <section
      className="relative w-full overflow-hidden py-8 sm:py-12 lg:py-16 bg-linear-to-br from-slate-900 via-blue-900 to-slate-900"
      aria-label="Galería de servicios destacados"
    >
      {/* Background */}
      <div
        className="absolute inset-0 z-0 opacity-40"
        style={{
          background: `
            radial-gradient(ellipse at 20% 80%, rgba(59, 130, 246, 0.3) 0%, transparent 50%),
            radial-gradient(ellipse at 80% 20%, rgba(168, 85, 247, 0.25) 0%, transparent 50%),
            radial-gradient(ellipse at 50% 50%, rgba(34, 197, 94, 0.15) 0%, transparent 70%)
          `,
          animation: "pulse 8s ease-in-out infinite",
        }}
        aria-hidden="true"
      />

      {/* Grid Pattern Overlay */}
      <div
        className="absolute inset-0 z-0 opacity-20"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
        aria-hidden="true"
      />

      {/* Overlay negro */}
      <div className="absolute inset-0 z-0 bg-black/30" aria-hidden="true" />

      {/* Contenedor del carrusel */}
      <div
        ref={carouselRef}
        className="relative z-10 w-full overflow-hidden px-4 sm:px-6 lg:px-8"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseLeave}
        role="region"
        aria-roledescription="carousel"
        aria-label="Banners de servicios"
      >
        {/* Slides */}
        <div
          className="flex transition-all duration-500 ease-out"
          style={{
            transform: `translateX(-${currentIndex * 100}%)`,
            transitionDuration: `${TRANSITION_DURATION}ms`,
            perspective: "1000px",
          }}
        >
          {BANNERS.map((banner, index) => (
            <BannerSlide
              key={banner.id}
              banner={banner}
              isActive={index === currentIndex}
              index={index}
            />
          ))}
        </div>

        {/* Flechas de navegación */}
        <button
          onClick={prevSlide}
          className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-20 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white/40 backdrop-blur-sm border border-white/20 shadow-lg flex items-center justify-center text-white hover:bg-white/60 hover:shadow-xl transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900 disabled:opacity-50 disabled:cursor-not-allowed"
          aria-label="Banner anterior"
        >
          <svg
            className="w-4 h-4 sm:w-5 sm:h-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15 19l-7-7 7-7"
            />
          </svg>
        </button>

        <button
          onClick={nextSlide}
          className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-20 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white/40 backdrop-blur-sm border border-white/20 shadow-lg flex items-center justify-center text-white hover:bg-white/60 hover:shadow-xl transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900 disabled:opacity-50 disabled:cursor-not-allowed"
          aria-label="Siguiente banner"
        >
          <svg
            className="w-4 h-4 sm:w-5 sm:h-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M9 5l7 7-7 7"
            />
          </svg>
        </button>

        {/* Indicadores */}
        <div className="absolute bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2 sm:gap-2.5">
          {BANNERS.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900 ${
                index === currentIndex
                  ? "bg-cyan-500 w-6 sm:w-8"
                  : "bg-white/60 hover:bg-white/90"
              }`}
              aria-label={`Ir al banner ${index + 1} de ${BANNERS.length}`}
              aria-current={index === currentIndex ? "true" : undefined}
            />
          ))}
        </div>

        {/* Contador de slides */}
        <div className="absolute bottom-4 sm:bottom-6 right-4 sm:right-6 z-20 px-3 py-1.5 rounded-full bg-black/40 backdrop-blur-sm text-white text-xs sm:text-sm font-medium">
          {currentIndex + 1} / {BANNERS.length}
        </div>
      </div>

      {/* Animations CSS */}
      <style>{`
        @keyframes pulse { 0%, 100% { opacity: 0.4; } 50% { opacity: 0.6; } }
      `}</style>
    </section>
  );
}

/* Slide individual */
const BannerSlide = memo(function BannerSlide({
  banner,
  isActive,
  index,
}: {
  banner: Banner;
  isActive: boolean;
  index: number;
}) {
  return (
    <article
      className="relative w-full shrink-0 flex items-center justify-center p-4 sm:p-6 lg:p-8"
      role="group"
      aria-roledescription="slide"
      aria-label={`Banner ${index + 1}`}
      {...(!isActive && { "aria-hidden": "true" })}
    >
      {/* Contenedor del banner */}
      <div
        className="relative w-full max-w-5xl rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl transition-all duration-500 ease-out"
        style={{
          boxShadow: isActive
            ? "0 25px 50px -12px rgba(0, 0, 0, 0.5), 0 0 100px rgba(34, 211, 238, 0.1)"
            : "0 10px 30px -10px rgba(0, 0, 0, 0.3)",
          transform: isActive ? "scale(1)" : "scale(0.98)",
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-linear-to-t from-black/10 via-transparent to-black/5 z-10 pointer-events-none" />

        {/* Imagen optimizada */}
        <Image
          src={banner.src}
          alt={banner.alt}
          width={1200}
          height={600}
          priority={index === 0}
          loading={index === 0 ? "eager" : "lazy"}
          quality={85}
          className="w-full h-auto object-contain"
          sizes="(max-width: 640px) 90vw, (max-width: 1024px) 85vw, 80vw"
        />
      </div>
    </article>
  );
});
