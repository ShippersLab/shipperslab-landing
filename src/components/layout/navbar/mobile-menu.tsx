"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useId, useRef, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";

import { MobileMenuPanel } from "@/components/layout/navbar/mobile-menu-panel";
import { NAV_LINKS } from "@/components/layout/navbar/nav-links";
import { CloseIcon, MenuIcon } from "@/components/ui/icons";
import { useI18n } from "@/i18n/provider";

const EASE = [0.23, 1, 0.32, 1] as const;

const subscribe = () => () => {};

const BACKGROUND_SELECTOR = "main, footer";
const DESKTOP_QUERY = "(min-width: 48rem)";

function setBackgroundInert(inert: boolean) {
  document.querySelectorAll<HTMLElement>(BACKGROUND_SELECTOR).forEach((element) => {
    element.inert = inert;
  });
}

type MobileMenuProps = {
  isOpen: boolean;
  onToggle: () => void;
  onClose: () => void;
  whatsappUrl: string | null;
};

export function MobileMenu({ isOpen, onToggle, onClose, whatsappUrl }: MobileMenuProps) {
  const { messages } = useI18n();
  const panelId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const canPortal = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );

  useEffect(() => {
    if (!isOpen) return;

    document.documentElement.classList.add("overflow-hidden");
    setBackgroundInert(true);
    const desktop = window.matchMedia(DESKTOP_QUERY);

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      onClose();
      buttonRef.current?.focus();
    }

    window.addEventListener("keydown", handleKeyDown);
    desktop.addEventListener("change", onClose);

    return () => {
      document.documentElement.classList.remove("overflow-hidden");
      setBackgroundInert(false);
      window.removeEventListener("keydown", handleKeyDown);
      desktop.removeEventListener("change", onClose);
    };
  }, [isOpen, onClose]);

  return (
    <div className="md:hidden">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={isOpen}
        aria-controls={isOpen ? panelId : undefined}
        aria-label={isOpen ? messages.nav.menuClose : messages.nav.menuOpen}
        onClick={onToggle}
        className="relative z-50 flex size-10 pointer-coarse:size-11 items-center justify-center rounded-full text-ink transition-colors duration-200 ease-out hover:bg-border/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={isOpen ? "close" : "menu"}
            initial={{ opacity: 0, scale: 0.25, filter: "blur(4px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, scale: 0.25, filter: "blur(4px)" }}
            transition={{ type: "spring", duration: 0.3, bounce: 0 }}
            className="flex"
          >
            {isOpen ? <CloseIcon size={20} /> : <MenuIcon size={20} />}
          </motion.span>
        </AnimatePresence>
      </button>

      {canPortal
        ? createPortal(
            <AnimatePresence>
              {isOpen ? (
                <motion.div
                  key="panel"
                  id={panelId}
                  data-lenis-prevent
                  className="fixed inset-0 z-40 flex flex-col bg-paper pt-24"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25, ease: EASE }}
                >
                  <MobileMenuPanel
                    links={NAV_LINKS}
                    onNavigate={onClose}
                    whatsappUrl={whatsappUrl}
                  />
                </motion.div>
              ) : null}
            </AnimatePresence>,
            document.body,
          )
        : null}
    </div>
  );
}
