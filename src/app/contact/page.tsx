// src/app/contact/page.tsx
import Link from "next/link";

export const metadata = {
  title: "Contacto · Ambos del Valle",
  description: "Visitanos, llamanos o seguinos en redes sociales.",
};

export default function ContactPage() {
  return (
    <main className="flex-1 bg-slate-50 min-h-screen">
      {/* ── Hero ─────────────────────────────────────────── */}
      <section className="relative border-b border-slate-200 py-20 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-teal-100/70 via-slate-50 to-slate-50 pointer-events-none" />
        <div className="container mx-auto px-6 relative text-center">
          <p className="text-[10px] text-slate-400 uppercase tracking-[0.4em] font-medium mb-4">
            San Fernando del Valle · Catamarca
          </p>
          <h1 className="text-5xl md:text-6xl font-bold text-slate-900 mb-4 tracking-tight">
            Contac<span className="text-teal-600">to</span>
          </h1>
          <p className="text-slate-500 text-lg max-w-md mx-auto leading-relaxed">
            Visitanos, escribinos o seguinos en nuestras redes sociales
          </p>
        </div>
      </section>

      {/* ── Tarjetas de contacto ──────────────────────────── */}
      <section className="container mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Dirección */}
          <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-8 flex flex-col items-center text-center hover:border-teal-400 hover:shadow-md transition-all duration-200">
            <span className="icon-[ph--map-pin] text-4xl text-teal-600 mb-4" />
            <p className="text-[10px] text-slate-400 uppercase tracking-[0.4em] font-medium mb-2">
              Dirección
            </p>
            <h2 className="text-lg font-bold text-slate-900 mb-3">
              Local Físico
            </h2>
            <p className="text-sm text-slate-500 leading-relaxed mb-5">
              Maestro Quiroga 122
              <br />
              San Fernando del Valle de Catamarca
              <br />
              Argentina (CP: 4700)
            </p>
            <Link
              href="https://maps.app.goo.gl/G6mdtnHbntgCHaMLA"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-teal-600 hover:bg-teal-500 text-white text-xs font-semibold py-2 px-5 rounded-full transition-colors tracking-wide"
            >
              <span className="icon-[ph--map-pin] text-sm" />
              Ver en Google Maps
            </Link>
          </div>

          {/* WhatsApp */}
          <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-8 flex flex-col items-center text-center hover:border-teal-400 hover:shadow-md transition-all duration-200">
            <span className="icon-[ph--whatsapp-logo] text-4xl text-teal-600 mb-4" />
            <p className="text-[10px] text-slate-400 uppercase tracking-[0.4em] font-medium mb-2">
              Celular
            </p>
            <h2 className="text-lg font-bold text-slate-900 mb-3">WhatsApp</h2>
            <Link
              href="https://wa.me/5493834002805"
              target="_blank"
              rel="noopener noreferrer"
              className="text-teal-600 hover:text-teal-500 font-semibold text-base mb-5 transition-colors"
            >
              +54 9 (383) 4 002805
            </Link>
            <div className="mt-auto pt-4 border-t border-slate-100 w-full space-y-1.5 text-xs text-slate-400">
              <p className="flex items-center justify-center gap-2">
                <span className="icon-[ph--clock] text-slate-400" />
                Lunes a Viernes: 9:00 – 20:00
              </p>
              <p className="flex items-center justify-center gap-2">
                <span className="icon-[ph--clock] text-slate-400" />
                Sábados: 9:00 – 14:00
              </p>
              <p className="flex items-center justify-center gap-2">
                <span className="icon-[ph--x-circle] text-slate-400" />
                Domingos y Feriados: Cerrado
              </p>
            </div>
          </div>

          {/* Email */}
          <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-8 flex flex-col items-center text-center hover:border-teal-400 hover:shadow-md transition-all duration-200">
            <span className="icon-[ph--envelope] text-4xl text-teal-600 mb-4" />
            <p className="text-[10px] text-slate-400 uppercase tracking-[0.4em] font-medium mb-2">
              Email
            </p>
            <h2 className="text-lg font-bold text-slate-900 mb-3">
              Correo electrónico
            </h2>
            <p className="text-sm text-slate-500 mb-4">Envianos tu consulta</p>
            <Link
              href="mailto:dulce-delirio-@hotmail.com"
              className="text-teal-600 hover:text-teal-500 font-semibold text-sm break-all transition-colors"
            >
              dulce-delirio-@hotmail.com
            </Link>
            <p className="text-xs text-slate-400 mt-4">
              Respondemos en menos de 24 horas
            </p>
          </div>
        </div>
      </section>

      {/* ── Redes Sociales ───────────────────────────────── */}
      <section className="border-t border-slate-200 bg-white py-20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <p className="text-[10px] text-slate-400 uppercase tracking-[0.4em] font-medium mb-2">
              Comunidad
            </p>
            <h2 className="text-3xl font-bold text-slate-900 tracking-tight">
              Seguinos en Redes
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl mx-auto">
            {[
              {
                href: "https://www.facebook.com/Ambos.Del.Valle.1",
                icon: "icon-[ph--facebook-logo]",
                label: "Facebook",
                handle: "@Ambos.Del.Valle.1",
              },
              {
                href: "https://www.instagram.com/ambos_delvalle_/",
                icon: "icon-[ph--instagram-logo]",
                label: "Instagram",
                handle: "@ambos_delvalle_",
              },
              {
                href: "https://wa.me/5493834002805",
                icon: "icon-[ph--whatsapp-logo]",
                label: "WhatsApp",
                handle: "Chateá con nosotros",
              },
            ].map(({ href, icon, label, handle }) => (
              <Link
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white border border-slate-200 hover:border-teal-400 p-6 rounded-2xl flex flex-col items-center text-center group transition-all duration-200 hover:bg-teal-50 shadow-sm hover:shadow-md"
              >
                <span
                  className={`${icon} text-4xl text-teal-600 group-hover:scale-110 transition-transform duration-200 mb-3`}
                />
                <p className="font-bold text-slate-900 text-sm group-hover:text-teal-700 transition-colors">
                  {label}
                </p>
                <p className="text-xs text-slate-400 mt-1">{handle}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Horarios ─────────────────────────────────────── */}
      <section className="border-t border-slate-200 py-20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <p className="text-[10px] text-slate-400 uppercase tracking-[0.4em] font-medium mb-2">
              Apertura
            </p>
            <h2 className="text-3xl font-bold text-slate-900 tracking-tight">
              Horarios de Atención
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-xl mx-auto">
            {[
              {
                dia: "Lunes a Viernes",
                horario: "9:00 – 20:00",
                icon: "icon-[ph--clock]",
                open: true,
              },
              {
                dia: "Sábados",
                horario: "9:00 – 14:00",
                icon: "icon-[ph--clock]",
                open: true,
              },
              {
                dia: "Domingos",
                horario: "Cerrado",
                icon: "icon-[ph--x-circle]",
                open: false,
              },
              {
                dia: "Feriados",
                horario: "Cerrado",
                icon: "icon-[ph--x-circle]",
                open: false,
              },
            ].map(({ dia, horario, icon, open }) => (
              <div
                key={dia}
                className="bg-white border border-slate-200 rounded-2xl px-5 py-4 flex items-center justify-between shadow-sm"
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`${icon} text-lg ${
                      open ? "text-teal-500" : "text-slate-400"
                    }`}
                  />
                  <span className="text-sm font-semibold text-slate-900">
                    {dia}
                  </span>
                </div>
                <span
                  className={`text-sm font-medium ${
                    open ? "text-teal-600" : "text-slate-400"
                  }`}
                >
                  {horario}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Mapa ─────────────────────────────────────────── */}
      <section className="border-t border-slate-200 bg-white py-20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <p className="text-[10px] text-slate-400 uppercase tracking-[0.4em] font-medium mb-2">
              Ubicación
            </p>
            <h2 className="text-3xl font-bold text-slate-900 tracking-tight">
              ¿Cómo llegar?
            </h2>
          </div>

          <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-sm aspect-video">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d1240.1457054004784!2d-65.78491574310021!3d-28.459604616193765!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94242900658f779b%3A0x4cb40dd931621a85!2sAMBOS%20Del%20Valle!5e0!3m2!1ses-419!2sar!4v1773168017380!5m2!1ses-419!2sar"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Ubicación del local"
            />
          </div>
          <p className="text-center text-sm text-slate-400 mt-4">
            Estamos cerca de la Universidad Nacional de Catamarca, a pocas
            cuadras de la plaza Virgen del Valle
          </p>
        </div>
      </section>
    </main>
  );
}
