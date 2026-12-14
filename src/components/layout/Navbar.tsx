import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, Phone, X } from "lucide-react";
import { navigation } from "../../data/navigation";
import { useActiveSection, useBodyScrollLock } from "../../lib/hooks";
import { waLink, waMessages } from "../../lib/whatsapp";
import { ActionLink } from "../ui/ActionLink";
import { Logo } from "../ui/Logo";
import { WhatsAppIcon } from "../ui/WhatsAppIcon";

const sectionIds = navigation.map((item) => item.id);

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const activeSection = useActiveSection(sectionIds);
  const menuRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useBodyScrollLock(menuOpen);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 18);
    }

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const previousFocus = document.activeElement as HTMLElement | null;
    const panel = menuRef.current;
    const focusableSelector =
      'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';
    const trigger = triggerRef.current;
    const panelFocusables = panel
      ? Array.from(panel.querySelectorAll<HTMLElement>(focusableSelector))
      : [];
    const focusables = trigger ? [trigger, ...panelFocusables] : panelFocusables;

    window.setTimeout(() => focusables[0]?.focus(), 50);

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        return;
      }

      if (event.key !== "Tab" || !panel || focusables.length === 0) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      previousFocus?.focus();
    };
  }, [menuOpen]);

  return (
    <>
      <header className={`navbar ${scrolled || menuOpen ? "navbar--scrolled" : ""}`.trim()}>
        <div className="navbar__inner">
          <a
            href="#inicio"
            className="navbar__brand"
            aria-label="LNORTE S.A.S Telecomunicaciones, ir al inicio"
            onClick={() => setMenuOpen(false)}
          >
            <Logo />
          </a>

          <nav className="navbar__nav" aria-label="Navegación principal">
            <ul className="navbar__links">
              {navigation.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      className={`navbar__link ${isActive ? "is-active" : ""}`.trim()}
                      aria-current={isActive ? "page" : undefined}
                    >
                      <span>{item.label}</span>
                      {isActive ? <span className="navbar__active-line" /> : null}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="navbar__actions">
            <a
              className="navbar__phone"
              href="tel:+573224562025"
              aria-label="Llamar a LNORTE al +57 322 456 2025"
            >
              <Phone size={15} aria-hidden="true" />
              <span>+57 322 456 2025</span>
            </a>
            <ActionLink
              href={waLink(waMessages.contract)}
              variant="primary"
              className="navbar__cta"
              leadingIcon={<WhatsAppIcon size={18} />}
            >
              Contratar ahora
            </ActionLink>
            <button
              ref={triggerRef}
              type="button"
              className="navbar__menu-button"
              aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMenuOpen((current) => !current)}
            >
              {menuOpen ? <X size={23} aria-hidden="true" /> : <Menu size={23} aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>

      <div
        className={`mobile-menu-layer ${menuOpen ? "is-open" : ""}`.trim()}
        aria-hidden={!menuOpen}
        inert={!menuOpen}
      >
        <button
          type="button"
          className="mobile-menu__backdrop"
          aria-label="Cerrar menú"
          tabIndex={-1}
          onClick={() => setMenuOpen(false)}
        />
        <div
          ref={menuRef}
          id="mobile-navigation"
          className="mobile-menu"
          role="navigation"
          aria-label="Navegación móvil"
        >
          <div className="mobile-menu__top">
            <span className="mobile-menu__eyebrow">MENÚ / LNORTE</span>
            <span className="mobile-menu__status">
              <span className="status-dot" aria-hidden="true" />
              Chitagá · Norte de Santander
            </span>
          </div>

          <ul className="mobile-menu__links">
            {navigation.map((item, index) => (
              <li key={item.id} style={{ "--menu-index": index } as React.CSSProperties}>
                <a
                  href={item.href}
                  className={activeSection === item.id ? "is-active" : ""}
                  onClick={() => setMenuOpen(false)}
                >
                  <span className="mobile-menu__index">0{index + 1}</span>
                  <span>{item.label}</span>
                  <ArrowUpRight size={19} aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>

          <div className="mobile-menu__footer">
            <ActionLink
              href={waLink(waMessages.contract)}
              variant="whatsapp"
              className="mobile-menu__cta"
              leadingIcon={<WhatsAppIcon size={20} />}
              onClick={() => setMenuOpen(false)}
            >
              Contratar por WhatsApp
            </ActionLink>
            <a className="mobile-menu__phone" href="tel:+573224562025">
              +57 322 456 2025
            </a>
            <p>Chitagá, Norte de Santander, Colombia.</p>
          </div>
        </div>
      </div>
    </>
  );
}
