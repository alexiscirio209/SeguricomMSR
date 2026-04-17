"use client";

import { useState, useEffect, type ReactNode, memo } from "react";
import Image from "next/image";

/* Tipos */
interface Service {
  id: number;
  icon: ReactNode;
  title: string;
  description: string;
  features: string[];
}

/* Constantes */
const WA_NUMBER = "522464708560";
const WA_BASE_MSG =
  "Hola Seguricom, quisiera saber más información y precios sobre su servicio ";
const WA_CTA_MSG =
  "Hola, Seguricom. ¿Podrían brindarme una asesoría para conocer más detalles de sus servicios?";
const SECTION_ID = "services-section";
const STAGGER_MS = 120;
const OBSERVER_THRESHOLD = 0.06;

const waLink = (service: string): string =>
  `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(WA_BASE_MSG + service)}`;

const waCtaLink = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(WA_CTA_MSG)}`;

/* URLs Cloudinary icons */
const ICON_URLS: Record<number, { src: string; alt: string }> = {
  1: {
    src: "https://res.cloudinary.com/dbq3cuzer/image/upload/f_auto,q_auto,w_56,h_56,c_scale/v1776205312/cctv_yrapjp.png",
    alt: "Ícono de videovigilancia CCTV",
  },
  2: {
    src: "https://res.cloudinary.com/dbq3cuzer/image/upload/f_auto,q_auto,w_56,h_56,c_scale/v1776205312/alarm_wdtoqp.png",
    alt: "Ícono de alarma de seguridad",
  },
  3: {
    src: "https://res.cloudinary.com/dbq3cuzer/image/upload/f_auto,q_auto,w_56,h_56,c_scale/v1776205312/ca_sybrtd.png",
    alt: "Ícono de control de acceso",
  },
  4: {
    src: "https://res.cloudinary.com/dbq3cuzer/image/upload/f_auto,q_auto,w_56,h_56,c_scale/v1776205312/gps_u2u1wm.png",
    alt: "Ícono de rastreo satelital GPS",
  },
  5: {
    src: "https://res.cloudinary.com/dbq3cuzer/image/upload/f_auto,q_auto,w_56,h_56,c_scale/v1776206602/peri_gmdiqw.png",
    alt: "Ícono de seguridad perimetral",
  },
  6: {
    src: "https://res.cloudinary.com/dbq3cuzer/image/upload/f_auto,q_auto,w_56,h_56,c_scale/v1776206602/mant_bycc0u.png",
    alt: "Ícono de mantenimiento y soporte",
  },
};

/* Datos de servicios */
const SERVICES: Service[] = [
  {
    id: 1,
    icon: 1,
    title: "Sistemas de Videovigilancia CCTV",
    description:
      "Kits de cámaras de alta definición con visión nocturna, detección de movimiento y almacenamiento en la nube.",
    features: [
      "Resolución HD",
      "Visión nocturna IR",
      "Detección inteligente",
      "Acceso remoto 24/7",
    ],
  },
  {
    id: 2,
    icon: 2,
    title: "Alarmas de Seguridad",
    description:
      "Sistemas de alarma con sirena y botón de pánico para la protección de su hogar o vecindario.",
    features: [
      "Potencia de sonido de 100 decibelios",
      "Respuesta inmediata",
      "Notificaciones push",
      "Activación remota 24/7",
    ],
  },
  {
    id: 3,
    icon: 3,
    title: "Control de Acceso",
    description:
      "Soluciones biométricas, tarjetas de proximidad y videoporteros para controlar el acceso a su hogar o instalaciones.",
    features: [
      "Huella digital / Facial",
      "Registro de accesos",
      "Accesos personalizados",
      "Integración con dispositivos moviles ",
    ],
  },
  {
    id: 4,
    icon: 4,
    title: "Rastreo Satelital de Vehículos",
    description:
      "Instalación de dispositovos GPS para localización en tiempo real, historial de rutas y alertas de movimiento para su vehiculo o flota vehicular.",
    features: [
      "Acceso a la plataforma y aplicación movil de rastreo satelital",
      "Alertas en tiempo real",
      "Historial de rutas",
      "Geocercas personalizables",
    ],
  },
  {
    id: 5,
    icon: 5,
    title: "Seguridad Perimetral",
    description:
      "Protección integral para exteriores con paneles de luz de seguridad, sensores de seguridad y cámaras panorámicas.",
    features: [
      "Detección perimetral temprana",
      "Sincronización automática",
      "Iluminación de seguridad automática",
      "Cobertura de 360 grados sin puntos ciegos",
    ],
  },
  {
    id: 6,
    icon: 6,
    title: "Mantenimiento & Soporte",
    description:
      "Servicio técnico especializado, actualizaciones y soporte prioritario para su tranquilidad.",
    features: [
      "Mantenimiento preventivo",
      "Soporte remoto",
      "Actualizaciones incluidas",
      "Seguimiento 24/7",
    ],
  },
];

/* Componente principal */
export default function Services() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = document.getElementById(SECTION_ID);
    if (!el) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: OBSERVER_THRESHOLD },
    );

    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section
      id={SECTION_ID}
      className={`relative py-12 lg:py-16 overflow-hidden transition-opacity duration-700 ease-out ${
        visible ? "opacity-100" : "opacity-0"
      }`}
    >
      {/* Fondo */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: [
            "radial-gradient(circle, rgba(34,211,238,0.06) 1px, transparent 1px)",
            "radial-gradient(ellipse 80% 50% at 50% -5%, rgba(34,211,238,0.1) 0%, transparent 70%)",
            "radial-gradient(ellipse 50% 40% at 90% 105%, rgba(59,130,246,0.08) 0%, transparent 70%)",
          ].join(", "),
          backgroundColor: "#fafbfd",
          backgroundSize: "32px 32px, 100% 100%, 100% 100%",
        }}
        aria-hidden="true"
      />

      {/* Contenido principal */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Encabezado de sección */}
        <header
          className={`text-center max-w-3xl mx-auto mb-10 lg:mb-14 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          } motion-safe:transition-all motion-safe:duration-700`}
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/80 border border-cyan-100 shadow-sm backdrop-blur-sm mb-6 lg:mb-7">
            <span className="relative flex h-2 w-2">
              <span className="motion-safe:animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-400" />
            </span>
            <span className="text-sm font-medium text-slate-600 tracking-wide">
              NUESTRAS SOLUCIONES
            </span>
          </div>

          {/* Título */}
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-[1.1] tracking-tight">
            <span className="bg-linear-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              SOLUCIONES DE SEGURIDAD
            </span>{" "}
            <span className="text-slate-800">A TU MEDIDA</span>
          </h2>

          {/* Línea decorativa */}
          <div className="flex items-center justify-center gap-3 mt-5 lg:mt-6 mb-5 lg:mb-6">
            <div
              className={`h-px bg-linear-to-r from-transparent to-cyan-400/60 motion-safe:transition-all motion-safe:duration-1000 motion-safe:delay-200 ${
                visible ? "w-14 opacity-100" : "w-0 opacity-0"
              }`}
            />
            <div
              className={`w-1.5 h-1.5 rounded-full bg-linear-to-br from-cyan-400 to-blue-500 motion-safe:transition-all motion-safe:duration-500 motion-safe:delay-400 ${
                visible ? "opacity-100 scale-100" : "opacity-0 scale-0"
              }`}
            />
            <div
              className={`h-px bg-linear-to-l from-transparent to-cyan-400/60 motion-safe:transition-all motion-safe:duration-1000 motion-safe:delay-200 ${
                visible ? "w-14 opacity-100" : "w-0 opacity-0"
              }`}
            />
          </div>

          {/* Subtítulo */}
          <p className="text-base sm:text-lg text-slate-500 leading-relaxed max-w-2xl mx-auto">
            Ofrecemos soluciones profesionales en seguridad, comunicación y
            automatización. Especialistas en alarmas, cámaras de
            videovigilancia, radiocomunicación, rastreo satelital,
            videoporteros, hogares inteligentes y enlaces inalámbricos."
          </p>
        </header>

        {/* Grid de servicios */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
          {SERVICES.map((service, i) => (
            <ServiceCard
              key={service.id}
              service={service}
              index={i}
              isVisible={visible}
            />
          ))}
        </div>

        {/* CTA */}
        <div
          className={`text-center mt-6 lg:mt-8 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          } motion-safe:transition-all motion-safe:duration-700 motion-safe:delay-500`}
        >
          <a
            href={waCtaLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 text-base font-semibold text-white rounded-xl bg-linear-to-r from-cyan-400 to-blue-500 shadow-lg shadow-cyan-400/20 hover:shadow-xl hover:shadow-cyan-400/30 motion-safe:transition-all motion-safe:duration-300 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-white"
          >
            {/* Ícono WhatsApp */}
            <svg
              className="w-5 h-5"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            Solicitar asesoría gratuita
            <svg
              className="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M13 7l5 5m0 0l-5 5m5-5H6"
              />
            </svg>
          </a>
          <p className="mt-2 text-sm text-slate-400">
            Sin compromiso · Respuesta en menos de 24 h
          </p>
        </div>
      </div>
    </section>
  );
}

/* Tarjeta de servicio */
const ServiceCard = memo(function ServiceCard({
  service,
  index,
  isVisible,
}: {
  service: Service;
  index: number;
  isVisible: boolean;
}) {
  const num = String(index + 1).padStart(2, "0");
  const iconData = ICON_URLS[service.id];

  return (
    <article
      className={`group relative ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      } motion-safe:transition-all motion-safe:duration-500 motion-safe:ease-out motion-safe:hover:-translate-y-1.5`}
      style={{ transitionDelay: isVisible ? `${index * STAGGER_MS}ms` : "0ms" }}
    >
      {/* Borde degradado */}
      <div
        className="absolute -inset-px rounded-2xl bg-linear-to-br from-cyan-400 via-blue-500 to-cyan-400 opacity-[0.1] motion-safe:transition-opacity motion-safe:duration-500 group-hover:opacity-100"
        aria-hidden="true"
      />

      {/* Glow */}
      <div
        className="absolute -inset-px rounded-2xl opacity-0 motion-safe:transition-opacity motion-safe:duration-500 group-hover:opacity-100 blur-lg bg-linear-to-br from-cyan-400/20 via-blue-500/15 to-cyan-400/20 -z-10"
        aria-hidden="true"
      />

      {/* Contenido */}
      <div className="relative h-full rounded-[15px] bg-white p-6 lg:p-7 flex flex-col">
        {/* Número */}
        <span
          className="absolute top-2 right-4 text-[4.5rem] font-black leading-none text-slate-900/2.5 select-none pointer-events-none"
          aria-hidden="true"
        >
          {num}
        </span>

        {/* Ícono con transición */}
        <div className="relative w-12 h-12 rounded-xl flex items-center justify-center overflow-hidden mb-5 shrink-0">
          {/* Capa reposo */}
          <div className="absolute inset-0 bg-slate-50 border border-slate-200/80 motion-safe:transition-opacity motion-safe:duration-500 group-hover:opacity-0" />
          {/* Capa hover */}
          <div className="absolute inset-0 bg-linear-to-br from-cyan-400 to-blue-500 opacity-0 motion-safe:transition-opacity motion-safe:duration-500 group-hover:opacity-100" />

          {/* Ícono */}
          <span className="relative z-10 motion-safe:transition-opacity motion-safe:duration-500 group-hover:opacity-0">
            {iconData && (
              <Image
                src={iconData.src}
                alt={iconData.alt}
                width={28}
                height={28}
                className="w-7 h-7 object-contain"
                loading="lazy"
                quality={85}
              />
            )}
          </span>

          {/* Ícono */}
          {iconData && (
            <span className="absolute z-10 opacity-0 motion-safe:transition-opacity motion-safe:duration-500 group-hover:opacity-100">
              <Image
                src={iconData.src}
                alt={iconData.alt}
                width={28}
                height={28}
                className="w-7 h-7 object-contain filter brightness-0 invert"
                loading="lazy"
                quality={85}
              />
            </span>
          )}
        </div>

        {/* Título */}
        <h3 className="text-lg font-bold text-slate-800 mb-2.5 leading-snug motion-safe:transition-colors motion-safe:duration-300 group-hover:text-slate-950">
          {service.title}
        </h3>

        {/* Descripción */}
        <p className="text-sm text-slate-500 leading-relaxed mb-5">
          {service.description}
        </p>

        {/* Características */}
        <ul className="space-y-2.5 mb-6 grow">
          {service.features.map((feat, fi) => (
            <li
              key={fi}
              className="flex items-center gap-2.5 text-sm text-slate-600"
            >
              <span className="shrink-0 w-5 h-5 rounded-full bg-slate-100 flex items-center justify-center motion-safe:transition-colors motion-safe:duration-500 group-hover:bg-cyan-50">
                <svg
                  className="w-3 h-3 text-blue-500/50 motion-safe:transition-colors motion-safe:duration-500 group-hover:text-blue-500"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={3}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </span>
              {feat}
            </li>
          ))}
        </ul>

        {/* Botón CTA */}
        <a
          href={waLink(service.title)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Cotizar ${service.title} vía WhatsApp`}
          className="relative inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-lg overflow-hidden border border-blue-500/15 bg-slate-50/60 text-blue-500 mt-auto motion-safe:transition-all motion-safe:duration-300 hover:border-transparent hover:bg-linear-to-r hover:from-cyan-400 hover:to-blue-500 hover:text-white hover:shadow-lg hover:shadow-cyan-400/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white"
        >
          Cotizar servicio
          <svg
            className="w-3.5 h-3.5 motion-safe:transition-transform motion-safe:duration-300 group-hover:translate-x-0.5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2.5}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M9 5l7 7-7 7"
            />
          </svg>
        </a>
      </div>
    </article>
  );
});
