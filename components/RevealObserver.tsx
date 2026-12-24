"use client";

import { useEffect } from "react";

// Anima cada bloque cuando entra en pantalla. Sin JS, todo queda visible.
const TARGETS: [string, string][] = [
  ["#contenido h2", "left"],
  ["#servicios li", "up"],
  ["#galeria li", "zoom"],
  ["#reservar form > div", "up"],
  ["#preguntas details", "up"],
  ["#contacto h2 + div > *", "up"],
];

export default function RevealObserver() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries
          .filter((e) => e.isIntersecting)
          .forEach((e, i) => {
            const el = e.target as HTMLElement;
            el.style.transitionDelay = `${Math.min(i, 5) * 80}ms`;
            el.dataset.fx = "in";
            io.unobserve(el);
          });
      },
      { rootMargin: "0px 0px -10% 0px" },
    );

    function register() {
      TARGETS.forEach(([selector, kind]) => {
        document.querySelectorAll<HTMLElement>(selector).forEach((el) => {
          if (el.dataset.fx !== undefined) return;
          el.dataset.fx = kind;
          io.observe(el);
        });
      });
    }

    register();
    // Los filtros crean elementos nuevos: también se animan
    const mo = new MutationObserver(register);
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);
  return null;
}
