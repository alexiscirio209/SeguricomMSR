"use client";

import { useState, useEffect } from "react";

/* Constantes */
const SECTION_ID = "contact-section";
const FORMSPREE_ENDPOINT = "https://formspree.io/f/mvzdawoj";

/* Tipos */
interface FormData {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  subject?: string;
  message?: string;
}

export default function Contact() {
  const [visible, setVisible] = useState(false);
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  /* Animación de entrada */
  useEffect(() => {
    const el = document.getElementById(SECTION_ID);
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  /* Validación de email */
  const validateEmail = (email: string): boolean => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  };

  /* Validación de teléfono */
  const validatePhone = (phone: string): boolean => {
    const regex = /^[\d\s\-\+\(\)]{10,}$/;
    return regex.test(phone);
  };

  /* Validar formulario */
  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim() || formData.name.length < 3) {
      newErrors.name = "El nombre debe tener al menos 3 caracteres";
    }

    if (!formData.email.trim() || !validateEmail(formData.email)) {
      newErrors.email = "Ingresa un correo electrónico válido";
    }

    if (!formData.phone.trim() || !validatePhone(formData.phone)) {
      newErrors.phone = "Ingresa un número de teléfono válido";
    }

    if (!formData.subject.trim()) {
      newErrors.subject = "Selecciona un asunto";
    }

    if (!formData.message.trim() || formData.message.length < 10) {
      newErrors.message = "El mensaje debe tener al menos 10 caracteres";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  /* Cambio de inputs */
  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Limpiar error
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  /* Enviar formulario */
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsSubmitting(true);

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          subject: formData.subject,
          message: formData.message,
          _subject: `Nuevo contacto de ${formData.name} - SEGURICOM`,
          _replyto: formData.email,
        }),
      });

      if (response.ok) {
        setSubmitSuccess(true);
        setFormData({
          name: "",
          email: "",
          phone: "",
          subject: "",
          message: "",
        });
        setTimeout(() => setSubmitSuccess(false), 5000);
      } else {
        const error = await response.json();
        console.error("Error de Formspree:", error);
        alert(
          "Hubo un error al enviar el formulario. Por favor intenta de nuevo.",
        );
      }
    } catch (error) {
      console.error("Error de red:", error);
      alert("Error de conexión. Verifica tu internet e intenta de nuevo.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id={SECTION_ID}
      className={`relative py-12 lg:py-16 overflow-hidden transition-opacity duration-700 ease-out ${
        visible ? "opacity-100" : "opacity-0"
      }`}
      // eslint-disable-next-line no-inline-styles
      style={{
        backgroundImage: [
          "radial-gradient(circle, rgba(34,211,238,0.06) 1px, transparent 1px)",
          "radial-gradient(ellipse 80% 50% at 50% -5%, rgba(34,211,238,0.1) 0%, transparent 70%)",
          "radial-gradient(ellipse 50% 40% at 90% 105%, rgba(59,130,246,0.08) 0%, transparent 70%)",
        ].join(", "),
        backgroundColor: "#fafbfd",
        backgroundSize: "32px 32px, 100% 100%, 100% 100%",
      }}
    >
      {/* Contenido principal */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Encabezado */}
        <header
          className={`text-center max-w-3xl mx-auto mb-10 lg:mb-14 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          } motion-safe:transition-all motion-safe:duration-700`}
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/80 border border-cyan-100 shadow-sm backdrop-blur-sm mb-6 lg:mb-7">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            <span className="text-sm font-medium text-slate-600">
              CONTÁCTANOS
            </span>
          </div>

          {/* Título */}
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-[1.1] tracking-tight">
            <span className="bg-linear-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              ¿TIENES ALGUNA PREGUNTA?
            </span>{" "}
            <span className="text-slate-800">ESTAMOS AQUÍ PARA AYUDARTE</span>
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
            Completa el formulario y nos pondremos en contacto contigo en menos
            de 24 horas.
          </p>
        </header>

        {/* Formulario */}
        <div
          className={`max-w-4xl mx-auto ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          } motion-safe:transition-all motion-safe:duration-700 motion-safe:delay-300`}
        >
          {/* Mensaje de éxito */}
          {submitSuccess && (
            <div className="mb-6 p-4 rounded-xl bg-emerald-500/20 border border-emerald-500/30 backdrop-blur-sm">
              <div className="flex items-center gap-3">
                <svg
                  className="w-6 h-6 text-emerald-400 shrink-0"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <p className="text-emerald-300 font-medium">
                  ¡Mensaje enviado con éxito! Te contactaremos pronto.
                </p>
              </div>
            </div>
          )}

          <form
            onSubmit={handleSubmit}
            className="rounded-2xl sm:rounded-3xl p-6 sm:p-8 lg:p-10 relative overflow-hidden"
            // eslint-disable-next-line no-inline-styles
            style={{
              background:
                "linear-gradient(135deg, #0f172a 0%, #1e3a8a 50%, #0f172a 100%)",
              boxShadow: `
                0 25px 50px -12px rgba(0, 0, 0, 0.5),
                0 0 100px rgba(34, 211, 238, 0.15),
                inset 0 1px 0 rgba(255, 255, 255, 0.1),
                inset 0 -1px 0 rgba(0, 0, 0, 0.3)
              `,
              border: "1px solid rgba(255, 255, 255, 0.15)",
            }}
            noValidate
          >
            {/* Pattern */}
            <div
              className="absolute inset-0 opacity-10 pointer-events-none"
              // eslint-disable-next-line no-inline-styles
              style={{
                backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.3) 1px, transparent 1px)`,
                backgroundSize: "24px 24px",
              }}
              aria-hidden="true"
            />

            {/* Pattern */}
            <div
              className="absolute inset-0 opacity-5 pointer-events-none"
              // eslint-disable-next-line no-inline-styles
              style={{
                backgroundImage: `
                  linear-gradient(45deg, rgba(34,211,238,0.15) 25%, transparent 25%, transparent 75%, rgba(34,211,238,0.15) 75%),
                  linear-gradient(45deg, rgba(34,211,238,0.15) 25%, transparent 25%, transparent 75%, rgba(34,211,238,0.15) 75%)
                `,
                backgroundSize: "40px 40px",
                backgroundPosition: "0 0, 20px 20px",
              }}
              aria-hidden="true"
            />

            {/* Fondo */}
            <div
              className="absolute inset-0 opacity-25"
              // eslint-disable-next-line no-inline-styles
              style={{
                backgroundImage: `
                  radial-gradient(ellipse at 20% 80%, rgba(59, 130, 246, 0.25) 0%, transparent 50%),
                  radial-gradient(ellipse at 80% 20%, rgba(168, 85, 247, 0.2) 0%, transparent 50%),
                  radial-gradient(ellipse at 50% 50%, rgba(34, 197, 94, 0.12) 0%, transparent 70%)
                `,
                animation: "pulse 8s ease-in-out infinite",
              }}
              aria-hidden="true"
            />

            {/* Overlay */}
            <div
              className="absolute inset-0 pointer-events-none"
              // eslint-disable-next-line no-inline-styles
              style={{
                background: `
                  radial-gradient(ellipse at 50% 0%, rgba(255,255,255,0.08) 0%, transparent 60%),
                  radial-gradient(ellipse at 50% 100%, rgba(0,0,0,0.2) 0%, transparent 60%)
                `,
              }}
              aria-hidden="true"
            />

            {/* Contenido */}
            <div className="relative z-10">
              <div className="grid sm:grid-cols-2 gap-5 lg:gap-6">
                {/* Nombre */}
                <div className="sm:col-span-1">
                  <label
                    htmlFor="name"
                    className="block text-sm font-semibold text-white mb-2"
                  >
                    Nombre completo *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-xl bg-white/10 border ${
                      errors.name
                        ? "border-red-500/50 focus:border-red-500"
                        : "border-white/20 focus:border-cyan-400"
                    } text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/20 transition-all duration-200`}
                    placeholder="Ej: Juan Pérez"
                    {...(errors.name && {
                      "aria-invalid": "true",
                      "aria-describedby": "name-error",
                    })}
                  />
                  {errors.name && (
                    <p
                      id="name-error"
                      className="mt-1.5 text-sm text-red-400 flex items-center gap-1"
                    >
                      <svg
                        className="w-4 h-4"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                          clipRule="evenodd"
                        />
                      </svg>
                      {errors.name}
                    </p>
                  )}
                </div>

                {/* Email */}
                <div className="sm:col-span-1">
                  <label
                    htmlFor="email"
                    className="block text-sm font-semibold text-white mb-2"
                  >
                    Correo electrónico *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-xl bg-white/10 border ${
                      errors.email
                        ? "border-red-500/50 focus:border-red-500"
                        : "border-white/20 focus:border-cyan-400"
                    } text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/20 transition-all duration-200`}
                    placeholder="Ej: juan@email.com"
                    {...(errors.email && {
                      "aria-invalid": "true",
                      "aria-describedby": "email-error",
                    })}
                  />
                  {errors.email && (
                    <p
                      id="email-error"
                      className="mt-1.5 text-sm text-red-400 flex items-center gap-1"
                    >
                      <svg
                        className="w-4 h-4"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                          clipRule="evenodd"
                        />
                      </svg>
                      {errors.email}
                    </p>
                  )}
                </div>

                {/* Teléfono */}
                <div className="sm:col-span-1">
                  <label
                    htmlFor="phone"
                    className="block text-sm font-semibold text-white mb-2"
                  >
                    Teléfono *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-xl bg-white/10 border ${
                      errors.phone
                        ? "border-red-500/50 focus:border-red-500"
                        : "border-white/20 focus:border-cyan-400"
                    } text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/20 transition-all duration-200`}
                    placeholder="Ej: +52 246 123 4567"
                    {...(errors.phone && {
                      "aria-invalid": "true",
                      "aria-describedby": "phone-error",
                    })}
                  />
                  {errors.phone && (
                    <p
                      id="phone-error"
                      className="mt-1.5 text-sm text-red-400 flex items-center gap-1"
                    >
                      <svg
                        className="w-4 h-4"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                          clipRule="evenodd"
                        />
                      </svg>
                      {errors.phone}
                    </p>
                  )}
                </div>

                {/* Asunto */}
                <div className="sm:col-span-1">
                  <label
                    htmlFor="subject"
                    className="block text-sm font-semibold text-white mb-2"
                  >
                    Asunto *
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-xl bg-white/10 border ${
                      errors.subject
                        ? "border-red-500/50 focus:border-red-500"
                        : "border-white/20 focus:border-cyan-400"
                    } text-white focus:outline-none focus:ring-2 focus:ring-cyan-400/20 transition-all duration-200 appearance-none cursor-pointer`}
                    {...(errors.subject && {
                      "aria-invalid": "true",
                      "aria-describedby": "subject-error",
                    })}
                  >
                    <option value="" className="bg-slate-800">
                      Selecciona un asunto
                    </option>
                    <option value="cotizacion" className="bg-slate-800">
                      Cotización
                    </option>
                    <option value="informacion" className="bg-slate-800">
                      Información general
                    </option>
                    <option value="otros" className="bg-slate-800">
                      Otros
                    </option>
                  </select>
                  {errors.subject && (
                    <p
                      id="subject-error"
                      className="mt-1.5 text-sm text-red-400 flex items-center gap-1"
                    >
                      <svg
                        className="w-4 h-4"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                          clipRule="evenodd"
                        />
                      </svg>
                      {errors.subject}
                    </p>
                  )}
                </div>

                {/* Mensaje */}
                <div className="sm:col-span-2">
                  <label
                    htmlFor="message"
                    className="block text-sm font-semibold text-white mb-2"
                  >
                    Mensaje *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={5}
                    className={`w-full px-4 py-3 rounded-xl bg-white/10 border ${
                      errors.message
                        ? "border-red-500/50 focus:border-red-500"
                        : "border-white/20 focus:border-cyan-400"
                    } text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/20 transition-all duration-200 resize-none`}
                    placeholder="Cuéntanos en qué podemos ayudarte..."
                    {...(errors.message && {
                      "aria-invalid": "true",
                      "aria-describedby": "message-error",
                    })}
                  />
                  {errors.message && (
                    <p
                      id="message-error"
                      className="mt-1.5 text-sm text-red-400 flex items-center gap-1"
                    >
                      <svg
                        className="w-4 h-4"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                          clipRule="evenodd"
                        />
                      </svg>
                      {errors.message}
                    </p>
                  )}
                </div>
              </div>

              {/* Botón de envío */}
              <div className="mt-6 lg:mt-8 flex justify-center">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full sm:w-auto px-8 py-4 text-base font-semibold text-white bg-linear-to-r from-cyan-500 to-blue-600 rounded-xl hover:shadow-lg hover:shadow-cyan-500/25 hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:ring-offset-2 focus:ring-offset-slate-900 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0 transition-all duration-300 flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <svg
                        className="animate-spin h-5 w-5"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        />
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        />
                      </svg>
                      Enviando...
                    </>
                  ) : (
                    <>
                      Enviar mensaje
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
                    </>
                  )}
                </button>
              </div>

              {/* Nota de privacidad */}
              <p className="mt-4 text-xs text-slate-400 text-center">
                Tus datos están protegidos. No compartimos tu información con
                terceros.
              </p>
            </div>
          </form>
        </div>
      </div>

      {/* Animations CSS */}
      <style>{`
        @keyframes pulse { 0%, 100% { opacity: 0.4; } 50% { opacity: 0.6; } }
      `}</style>
    </section>
  );
}
