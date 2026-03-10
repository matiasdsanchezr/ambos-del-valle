"use client";
import { authClient } from "@/lib/auth-client";
import Link from "next/link";
import { useState, useEffect } from "react";
import { redirect } from "next/navigation";
import Image from "next/image";

type HeaderProps = {
  isFixed?: boolean;
};

export const Header = ({ isFixed = false }: HeaderProps) => {
  const session = authClient.useSession().data;
  const [displayMobileMenu, setDisplayMobileMenu] = useState(false);
  const [displayUserMenu, setDisplayUserMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`top-0 left-0 w-full z-50 transition-all duration-300 border-b border-slate-200 ${
        isFixed ? "fixed" : "sticky"
      } ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-md shadow-slate-200/80"
          : "bg-white"
      }`}
    >
      {/* Top bar */}
      <div className="bg-teal-600 hidden lg:block">
        <div className="container mx-auto px-6 py-1.5 flex justify-between items-center text-xs text-teal-100">
          <span>
            Envíos a toda Argentina · San Fernando del Valle, Catamarca
          </span>
          <div className="flex items-center gap-5">
            <Link
              href="https://wa.me/5493834002805"
              target="_blank"
              className="flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <span className="icon-[ph--whatsapp-logo]" />
              WhatsApp
            </Link>
            <Link
              href="https://www.instagram.com/ambos_delvalle_/"
              target="_blank"
              className="flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <span className="icon-[ph--instagram-logo]" />
              Instagram
            </Link>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-4">
        {/* Desktop Header */}
        <div className="hidden lg:flex items-center justify-between">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-3 group"
            aria-label="Ir a Inicio"
          >
            <Image
              src="/Logo.png"
              alt="Ambos del Valle"
              width={64}
              height={64}
              className="opacity-90 group-hover:opacity-100 transition-opacity"
            />
            <div className="flex flex-col leading-tight">
              <span className="text-slate-900 font-bold text-base tracking-[0.2em] uppercase">
                Ambos
              </span>
              <span className="text-teal-600 text-[10px] tracking-[0.4em] uppercase font-medium">
                del Valle
              </span>
            </div>
          </Link>

          {/* Nav */}
          <nav
            className="flex items-center gap-8"
            aria-label="Navegación principal"
          >
            {[
              { href: "/", label: "Inicio", icon: "icon-[ph--house]" },
              {
                href: "/products",
                label: "Colección",
                icon: "icon-[ph--handbag]",
              },
              {
                href: "/contact",
                label: "Contacto",
                icon: "icon-[ph--envelope]",
              },
            ].map(({ href, label, icon }) => (
              <Link
                key={href}
                href={href}
                className="relative text-slate-500 hover:text-teal-700 text-sm font-medium tracking-widest uppercase transition-colors duration-200 group flex items-center gap-2"
              >
                <span className={`${icon} text-base`} />
                {label}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-teal-500 group-hover:w-full transition-all duration-300" />
              </Link>
            ))}
            {session?.user?.role === "admin" && (
              <Link
                href="/admin/products"
                className="relative text-teal-600 hover:text-teal-700 text-sm font-medium tracking-widest uppercase transition-colors duration-200 group flex items-center gap-2"
              >
                <span className="icon-[ph--shield-check] text-base" />
                Admin
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-teal-500 group-hover:w-full transition-all duration-300" />
              </Link>
            )}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2">
            {session?.user && (
              <Link
                href="/cart"
                className="p-2.5 text-slate-500 hover:text-teal-700 hover:bg-teal-50 rounded-full transition-all"
                aria-label="Ver carrito"
              >
                <span className="icon-[ph--shopping-cart] text-xl" />
              </Link>
            )}

            {session?.user ? (
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setDisplayUserMenu((s) => !s)}
                  className="flex items-center gap-2.5 px-4 py-2 rounded-full border border-slate-300 hover:border-teal-400 text-slate-600 hover:text-teal-700 bg-white transition-all duration-200"
                  aria-expanded={displayUserMenu}
                  aria-haspopup="menu"
                >
                  <span className="icon-[ph--user-circle] text-xl" />
                  <span
                    className="text-sm font-medium truncate"
                    style={{ maxWidth: 110 }}
                  >
                    {session.user.name}
                  </span>
                  <span
                    className={`icon-[ph--caret-down] text-sm transition-transform duration-200 ${
                      displayUserMenu ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {displayUserMenu && (
                  <div
                    className="absolute right-0 mt-3 w-56 bg-white border border-slate-200 rounded-2xl shadow-xl shadow-slate-200/60 overflow-hidden z-50"
                    role="menu"
                  >
                    <div className="px-4 py-3 border-b border-slate-100">
                      <p className="text-[10px] text-slate-400 uppercase tracking-widest">
                        Mi cuenta
                      </p>
                      <p className="text-slate-900 text-sm font-semibold mt-0.5 truncate">
                        {session.user.name}
                      </p>
                    </div>
                    <div className="py-1.5">
                      <Link
                        href="/settings/profile"
                        className="flex items-center gap-3 px-4 py-2.5 text-sm text-slate-500 hover:text-teal-700 hover:bg-teal-50 transition-colors"
                        role="menuitem"
                        onClick={() => setDisplayUserMenu(false)}
                      >
                        <span className="icon-[ph--user] text-base" />
                        Editar perfil
                      </Link>
                      <Link
                        href="/settings/security"
                        className="flex items-center gap-3 px-4 py-2.5 text-sm text-slate-500 hover:text-teal-700 hover:bg-teal-50 transition-colors"
                        role="menuitem"
                        onClick={() => setDisplayUserMenu(false)}
                      >
                        <span className="icon-[ph--lock-key] text-base" />
                        Seguridad
                      </Link>
                    </div>
                    <div className="border-t border-slate-100 py-1.5">
                      <button
                        className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-500 hover:text-red-600 hover:bg-red-50 transition-colors"
                        onClick={() => {
                          authClient.signOut();
                          redirect("/");
                        }}
                        role="menuitem"
                      >
                        <span className="icon-[ph--sign-out] text-base" />
                        Cerrar sesión
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-2 ml-2">
                <Link
                  href="/auth/sign-in"
                  className="px-4 py-2 text-sm text-slate-500 hover:text-teal-700 font-medium tracking-wide transition-colors"
                >
                  Iniciar sesión
                </Link>
                <Link
                  href="/auth/sign-up"
                  className="px-5 py-2 text-sm font-semibold bg-teal-600 hover:bg-teal-500 text-white rounded-full transition-colors tracking-wide"
                >
                  Registrarse
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* Mobile Header */}
        <div className="lg:hidden flex items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-2"
            aria-label="Ir a Inicio"
          >
            <span className="text-slate-900 font-bold text-lg tracking-[0.15em] uppercase">
              Ambos <span className="text-teal-600">del Valle</span>
            </span>
          </Link>
          <div className="flex items-center gap-2">
            {session?.user && (
              <Link
                href="/cart"
                aria-label="Ver carrito"
                className="p-2 text-slate-500 hover:text-teal-700 transition-colors"
              >
                <span className="icon-[ph--shopping-cart] text-xl" />
              </Link>
            )}
            <button
              type="button"
              aria-label="Abrir menú"
              onClick={() => setDisplayMobileMenu((s) => !s)}
              className="p-2 text-slate-500 hover:text-teal-700 transition-colors"
            >
              <span
                className={`text-xl ${
                  displayMobileMenu ? "icon-[ph--x]" : "icon-[ph--list]"
                }`}
              />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {displayMobileMenu && (
        <div className="lg:hidden border-t border-slate-200 bg-white">
          <nav className="container mx-auto px-6 py-4 flex flex-col gap-1">
            {session?.user && (
              <div className="flex items-center gap-3 py-3 mb-3 border-b border-slate-100">
                <span className="icon-[ph--user-circle] text-2xl text-teal-600" />
                <div>
                  <p className="text-slate-900 font-semibold text-sm">
                    {session.user.name}
                  </p>
                  <p className="text-slate-400 text-xs tracking-wide">
                    Mi cuenta
                  </p>
                </div>
              </div>
            )}

            {[
              { href: "/", label: "Inicio", icon: "icon-[ph--house]" },
              {
                href: "/products",
                label: "Colección",
                icon: "icon-[ph--handbag]",
              },
              {
                href: "/contact",
                label: "Contacto",
                icon: "icon-[ph--envelope]",
              },
            ].map(({ href, label, icon }) => (
              <Link
                key={href}
                href={href}
                className="flex items-center gap-3 px-3 py-3 text-slate-500 hover:text-teal-700 hover:bg-teal-50 rounded-xl transition-colors"
                onClick={() => setDisplayMobileMenu(false)}
              >
                <span className={`${icon} text-lg`} />
                <span className="font-medium tracking-widest uppercase text-sm">
                  {label}
                </span>
              </Link>
            ))}

            {session?.user?.role === "admin" && (
              <Link
                href="/admin/products"
                className="flex items-center gap-3 px-3 py-3 text-teal-600 hover:bg-teal-50 rounded-xl transition-colors"
                onClick={() => setDisplayMobileMenu(false)}
              >
                <span className="icon-[ph--shield-check] text-lg" />
                <span className="font-medium tracking-widest uppercase text-sm">
                  Admin
                </span>
              </Link>
            )}

            <div className="border-t border-slate-100 mt-3 pt-3 flex flex-col gap-1">
              {session?.user ? (
                <>
                  <Link
                    href="/settings/profile"
                    className="flex items-center gap-3 px-3 py-3 text-slate-500 hover:text-teal-700 hover:bg-teal-50 rounded-xl transition-colors"
                    onClick={() => setDisplayMobileMenu(false)}
                  >
                    <span className="icon-[ph--user] text-lg" />
                    <span className="font-medium">Editar perfil</span>
                  </Link>
                  <Link
                    href="/settings/security"
                    className="flex items-center gap-3 px-3 py-3 text-slate-500 hover:text-teal-700 hover:bg-teal-50 rounded-xl transition-colors"
                    onClick={() => setDisplayMobileMenu(false)}
                  >
                    <span className="icon-[ph--lock-key] text-lg" />
                    <span className="font-medium">Seguridad</span>
                  </Link>
                  <button
                    className="flex items-center gap-3 px-3 py-3 text-red-500 hover:bg-red-50 rounded-xl transition-colors"
                    onClick={() => {
                      authClient.signOut();
                      setDisplayMobileMenu(false);
                      redirect("/");
                    }}
                  >
                    <span className="icon-[ph--sign-out] text-lg" />
                    <span className="font-medium">Cerrar sesión</span>
                  </button>
                </>
              ) : (
                <div className="flex flex-col gap-2 pt-1">
                  <Link
                    href="/auth/sign-in"
                    className="flex items-center justify-center gap-2 px-4 py-3 border border-slate-300 hover:border-teal-400 text-slate-600 hover:text-teal-700 bg-white rounded-xl font-medium transition-colors"
                    onClick={() => setDisplayMobileMenu(false)}
                  >
                    <span className="icon-[ph--sign-in] text-lg" />
                    Iniciar sesión
                  </Link>
                  <Link
                    href="/auth/sign-up"
                    className="flex items-center justify-center gap-2 px-4 py-3 bg-teal-600 hover:bg-teal-500 text-white rounded-xl font-semibold transition-colors"
                    onClick={() => setDisplayMobileMenu(false)}
                  >
                    <span className="icon-[ph--user-plus] text-lg" />
                    Registrarse
                  </Link>
                </div>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
