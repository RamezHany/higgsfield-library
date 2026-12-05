"use client";

import { useEffect, useState } from "react";

/** Sticky reference list that follows the section currently in view. */
export function DocsNav({ items }: { items: readonly (readonly [string, string])[] }) {
  const [active, setActive] = useState(items[0]?.[0] ?? "");

  useEffect(() => {
    const sections = items
      .map(([id]) => document.getElementById(id))
      .filter((node): node is HTMLElement => node !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) setActive(visible[0].target.id);
      },
      { rootMargin: "-92px 0px -62% 0px", threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [items]);

  return (
    <aside className="docs__nav" aria-label="Effect reference">
      <span className="docs__nav-label">Reference</span>
      {items.map(([id, label]) => (
        <a
          key={id}
          href={`#${id}`}
          className={active === id ? "is-active" : undefined}
          aria-current={active === id ? "location" : undefined}
        >
          {label}
        </a>
      ))}
    </aside>
  );
}
