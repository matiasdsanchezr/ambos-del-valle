import Link from "next/link";

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 border-t border-slate-800">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {/* Marca */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="flex flex-col leading-tight">
                <span className="text-white font-bold text-base tracking-[0.2em] uppercase">
                  Ambos
                </span>
                <span className="text-teal-400 text-[10px] tracking-[0.4em] uppercase font-medium">
                  del Valle
                </span>
              </div>
            </div>
            <p className="text-sm text-slate-400 mb-5 leading-relaxed">
              Maestro Quiroga 122, San Fernando del Valle de Catamarca (CP:
              4700), Argentina
            </p>
            <Link
              href="https://maps.app.goo.gl/G6mdtnHbntgCHaMLA"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-teal-600 hover:bg-teal-500 rounded-full transition-colors tracking-wide"
            >
              <span className="icon-[ph--map-pin] text-sm" />
              Ver en Google Maps
            </Link>
          </div>

          {/* Contacto */}
          <div>
            <h3 className="text-[10px] text-slate-500 uppercase tracking-widest font-medium mb-4">
              Contacto
            </h3>
            <ul className="space-y-3">
              <li>
                <Link
                  href="https://wa.me/5493834002805"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-sm text-slate-400 hover:text-white transition-colors group"
                >
                  <span className="icon-[ph--whatsapp-logo] text-lg text-slate-500 group-hover:text-teal-400 transition-colors" />
                  +54 9 (383) 4 002805
                </Link>
              </li>
              <li>
                <Link
                  href="mailto:dulce-delirio-@hotmail.com"
                  className="flex items-center gap-3 text-sm text-slate-400 hover:text-white transition-colors group"
                >
                  <span className="icon-[ph--envelope] text-lg text-slate-500 group-hover:text-teal-400 transition-colors" />
                  dulce-delirio-@hotmail.com
                </Link>
              </li>
            </ul>

            <div className="mt-5 pt-4 border-t border-slate-800/60 space-y-1.5 text-xs text-slate-500">
              <p className="flex items-center gap-2">
                <span className="icon-[ph--clock] text-slate-600" />
                Lunes a Viernes: 9:00 – 20:00
              </p>
              <p className="flex items-center gap-2">
                <span className="icon-[ph--clock] text-slate-600" />
                Sábados: 9:00 – 14:00
              </p>
              <p className="flex items-center gap-2">
                <span className="icon-[ph--x-circle] text-slate-600" />
                Domingos y Feriados: Cerrado
              </p>
            </div>
          </div>

          {/* Redes sociales */}
          <div>
            <h3 className="text-[10px] text-slate-500 uppercase tracking-widest font-medium mb-4">
              Seguinos
            </h3>
            <div className="flex flex-col gap-2">
              {[
                {
                  href: "https://www.facebook.com/Ambos.Del.Valle.1",
                  icon: "icon-[ph--facebook-logo]",
                  label: "Facebook",
                },
                {
                  href: "https://www.instagram.com/ambos_delvalle_/",
                  icon: "icon-[ph--instagram-logo]",
                  label: "Instagram",
                },
                {
                  href: "https://wa.me/+5493834002805",
                  icon: "icon-[ph--whatsapp-logo]",
                  label: "WhatsApp",
                },
              ].map(({ href, icon, label }) => (
                <Link
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 px-3 py-2.5 text-sm text-slate-400 hover:text-white hover:bg-slate-800 rounded-xl transition-colors group"
                >
                  <span
                    className={`${icon} text-lg text-slate-500 group-hover:text-teal-400 transition-colors`}
                  />
                  {label}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-slate-800 mt-10 pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {currentYear} Ambos del Valle. Todos los derechos reservados.</p>
          <div className="flex items-center gap-4">
            <Link
              href="/contact"
              className="hover:text-slate-300 font-medium transition-colors tracking-wide"
            >
              Contacto
            </Link>
            <span className="text-slate-700">|</span>
            <Link
              href="/terminos-y-condiciones"
              className="hover:text-slate-300 font-medium transition-colors tracking-wide"
            >
              Términos y Condiciones
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
