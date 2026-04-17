"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";

// Constantes WhatsApp
const WA_NUMBER = "522464708560";
const WA_COTIZACION_MSG =
  "Hola, Seguricom. Me gustaría obtener una cotización para mis necesidades de seguridad";
const WHATSAPP_COTIZACION_URL = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(WA_COTIZACION_MSG)}`;

// imágenes Cloudinary
const HERO_IMAGES = [
  {
    src: "https://res.cloudinary.com/dbq3cuzer/image/upload/f_auto,q_auto,w_1200,c_fill,g_auto/v1776133238/bnnr2_bvdwtv.jpg",
    alt: "Sistema de cámaras de seguridad profesional instalado por SEGURICOM-MSR",
  },
  {
    src: "https://res.cloudinary.com/dbq3cuzer/image/upload/f_auto,q_auto,w_1200,c_fill,g_auto/v1776133239/bnnr3_z0ard0.jpg",
    alt: "Técnico especializado instalando alarma certificada en hogar",
  },
  {
    src: "https://res.cloudinary.com/dbq3cuzer/image/upload/f_auto,q_auto,w_1200,c_fill,g_auto/v1776133247/bnnr4_pyzuv8.jpg",
    alt: "Panel de control de seguridad monitoreo 24/7",
  },
  {
    src: "https://res.cloudinary.com/dbq3cuzer/image/upload/f_auto,q_auto,w_1200,c_fill,g_auto/v1776133247/bnnr5_byp7qj.jpg",
    alt: "Equipo de SEGURICOM-MSR brindando asesoría personalizada",
  },
];

// Configuración del carrusel
const CAROUSEL_CONFIG = {
  interval: 5000,
  transitionDuration: 700,
};

export default function Hero() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Entrance animation
  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  // Auto-rotate carousel
  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % HERO_IMAGES.length);
    }, CAROUSEL_CONFIG.interval);

    return () => clearInterval(interval);
  }, [isPaused]);

  // Handlers
  const goToPrevious = useCallback(() => {
    setCurrentImageIndex((prev) =>
      prev === 0 ? HERO_IMAGES.length - 1 : prev - 1,
    );
  }, []);

  const goToNext = useCallback(() => {
    setCurrentImageIndex((prev) => (prev + 1) % HERO_IMAGES.length);
  }, []);

  const goToImage = useCallback((index: number) => {
    setCurrentImageIndex(index);
  }, []);

  // Scroll
  const scrollToServices = (e: React.MouseEvent) => {
    e.preventDefault();
    const element = document.getElementById("servicios");
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-linear-to-br from-slate-900 via-blue-900 to-slate-900">
      {/* Background */}
      <div
        className="absolute inset-0 z-0 opacity-40"
        // eslint-disable-next-line no-inline-styles
        style={{
          background: `
            radial-gradient(ellipse at 20% 80%, rgba(59, 130, 246, 0.3) 0%, transparent 50%),
            radial-gradient(ellipse at 80% 20%, rgba(168, 85, 247, 0.25) 0%, transparent 50%),
            radial-gradient(ellipse at 50% 50%, rgba(34, 197, 94, 0.15) 0%, transparent 70%)
          `,
          animation: "pulse 8s ease-in-out infinite",
        }}
      />

      {/* Grid Pattern Overlay */}
      <div
        className="absolute inset-0 z-0 opacity-20"
        // eslint-disable-next-line no-inline-styles
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      {/* Contenido Principal */}
      <div className="relative z-10 flex min-h-screen items-center">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
            {/* Columna de Texto */}
            <div
              className={`text-center lg:text-left space-y-6 transition-all duration-700 ease-out ${
                isLoaded
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-6"
              }`}
            >
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 backdrop-blur-sm">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-sm font-medium text-white/90">
                  BIENVENIDO A SEGURICOM-MSR
                </span>
              </div>

              {/* Headline */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.1]">
                PROTEGEMOS SU{" "}
                <span className="relative">
                  <span className="relative z-10 bg-linear-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                    Casa o Negocio
                  </span>
                </span>
              </h1>

              {/* Subheading */}
              <p className="text-lg sm:text-xl text-slate-300 max-w-xl mx-auto lg:mx-0 leading-relaxed">
                Especialista en seguridad, con más de 10 años operando en los
                estados de Tlaxcala y Puebla. Ofrecemos las mejores soluciones
                tecnológicas para garantizar la tranquilidad de su negocio u
                hogar.
              </p>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-2">
                {/* Botón Cotización */}
                <a
                  href={WHATSAPP_COTIZACION_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-white bg-linear-to-r from-cyan-500 to-blue-600 rounded-xl overflow-hidden transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/25 hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:ring-offset-2 focus:ring-offset-slate-900"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    Quiero mi cotización
                    <svg
                      className="w-4 h-4 transition-transform group-hover:translate-x-1"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M13 7l5 5m0 0l-5 5m5-5H6"
                      />
                    </svg>
                  </span>
                  <span className="absolute inset-0 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite] bg-linear-to-r from-transparent via-white/20 to-transparent" />
                </a>

                {/* Botón CTA */}
                <button
                  onClick={scrollToServices}
                  className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-white border border-white/30 rounded-xl hover:bg-white/10 transition-all duration-300 hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-white/50 focus:ring-offset-2 focus:ring-offset-slate-900 cursor-pointer"
                >
                  Ver soluciones
                </button>
              </div>

              {/* Social Proof */}
              <div className="flex flex-wrap items-center gap-6 pt-6 justify-center lg:justify-start">
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4].map((i) => (
                    <div
                      key={i}
                      className="w-10 h-10 rounded-full border-2 border-slate-900 bg-linear-to-br from-cyan-500 to-blue-600 flex items-center justify-center"
                      aria-hidden="true"
                    >
                      <svg
                        className="w-5 h-5 text-white"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2.5}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    </div>
                  ))}
                </div>
                <div className="text-sm text-slate-400">
                  <span className="font-semibold text-white">+100</span>{" "}
                  Clientes satisfechos
                </div>
              </div>
            </div>

            {/* Columna de Carrusel */}
            <div
              className={`relative flex justify-center lg:justify-end transition-all duration-700 delay-200 ease-out ${
                isLoaded
                  ? "opacity-100 translate-x-0"
                  : "opacity-0 translate-x-6"
              }`}
            >
              {/* Decorative blobs */}
              <div className="absolute -top-10 -right-10 w-72 h-72 bg-cyan-500/20 rounded-full blur-3xl animate-pulse" />
              <div className="absolute -bottom-10 -left-10 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl animate-pulse delay-1000" />

              {/* Carousel Container */}
              <div
                className="relative w-full max-w-md lg:max-w-none"
                onMouseEnter={() => setIsPaused(true)}
                onMouseLeave={() => setIsPaused(false)}
              >
                {/* Image Frame */}
                <div className="relative aspect-square rounded-3xl overflow-hidden border border-white/10 shadow-2xl shadow-black/50 bg-white/5 backdrop-blur-sm">
                  {/* Images Stack */}
                  {HERO_IMAGES.map((image, index) => (
                    <div
                      key={index}
                      className={`absolute inset-0 transition-opacity duration-${CAROUSEL_CONFIG.transitionDuration} ease-in-out ${
                        index === currentImageIndex
                          ? "opacity-100 z-10"
                          : "opacity-0 z-0 pointer-events-none"
                      }`}
                    >
                      <Image
                        src={image.src}
                        alt={image.alt}
                        fill
                        className="object-cover object-center transition-transform duration-500 hover:scale-105"
                        sizes="(max-width: 768px) 100vw, 50vw"
                        priority={index === 0}
                        quality={85}
                        loading={index === 0 ? "eager" : "lazy"}
                      />
                      {/* Overlay gradient for depth */}
                      <div className="absolute inset-0 bg-linear-to-t from-slate-900/40 via-transparent to-transparent" />
                    </div>
                  ))}

                  {/* Navigation Arrows */}
                  <button
                    onClick={goToPrevious}
                    aria-label="Imagen anterior"
                    className="absolute left-3 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-black/30 text-white/80 hover:bg-black/50 hover:text-white transition-all opacity-0 group-hover:opacity-100 focus:opacity-100 backdrop-blur-sm"
                  >
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15 19l-7-7 7-7"
                      />
                    </svg>
                  </button>
                  <button
                    onClick={goToNext}
                    aria-label="Siguiente imagen"
                    className="absolute right-3 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-black/30 text-white/80 hover:bg-black/50 hover:text-white transition-all opacity-0 group-hover:opacity-100 focus:opacity-100 backdrop-blur-sm"
                  >
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </button>

                  {/* Progress Indicator */}
                  <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 flex gap-1.5">
                    {HERO_IMAGES.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => goToImage(index)}
                        aria-label={`Ir a imagen ${index + 1}`}
                        aria-current={
                          index === currentImageIndex ? "true" : "false"
                        }
                        className={`w-2 h-2 rounded-full transition-all duration-300 ${
                          index === currentImageIndex
                            ? "bg-white w-4"
                            : "bg-white/40 hover:bg-white/70"
                        }`}
                      />
                    ))}
                  </div>
                </div>

                {/* Floating Badge */}
                <div className="absolute -bottom-4 -right-4 sm:bottom-6 sm:-right-6 px-5 py-3 bg-white rounded-2xl shadow-xl flex items-center gap-3 animate-bounce-slow z-30">
                  <div className="w-10 h-10 rounded-full bg-linear-to-br from-emerald-400 to-cyan-500 flex items-center justify-center">
                    <svg
                      className="w-5 h-5 text-white"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                      />
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500">Garantía</p>
                    <p className="text-sm font-semibold text-slate-800">
                      Instalación certificada
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce">
        <button
          aria-label="Scroll to content"
          className="p-2 rounded-full border border-white/30 text-white/70 hover:text-white hover:border-white/60 transition-colors"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </button>
      </div>

      {/* Animations CSS */}
      <style>{`
        @keyframes pulse { 0%, 100% { opacity: 0.4; } 50% { opacity: 0.6; } }
        @keyframes shimmer { 100% { transform: translateX(100%); } }
        @keyframes bounce-slow { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-8px); } }
        .animate-bounce-slow { animation: bounce-slow 3s ease-in-out infinite; }
      `}</style>
    </section>
  );
}
