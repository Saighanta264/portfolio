"use client";

import { useEffect, useState } from "react";

export default function SideNav({ items }: { items: { id: string; label: string }[] }) {
  const [active, setActive] = useState(items[0].id);

  useEffect(() => {
    const update = () => {
      const line = innerHeight * 0.35;
      const atEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
      const passed = items.filter(({ id }) => {
        const el = document.getElementById(id);
        return el && el.getBoundingClientRect().top <= line;
      });
      setActive((atEnd ? items.at(-1) : (passed.at(-1) ?? items[0]))!.id);
    };
    update();
    addEventListener("scroll", update, { passive: true });
    addEventListener("resize", update);
    return () => {
      removeEventListener("scroll", update);
      removeEventListener("resize", update);
    };
  }, [items]);

  return (
    <nav className="side-nav" aria-label="On this page">
      {items.map((i) => (
        <a key={i.id} href={`#${i.id}`} aria-current={i.id === active ? "true" : undefined}>
          {i.label}
        </a>
      ))}
    </nav>
  );
}
