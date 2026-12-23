"use client";

import Image from "next/image";
import { asset } from "@/lib/asset";
import { useEffect, useRef, useState } from "react";
import { useLenis } from "lenis/react";
import { ArrowUpRight, Close, Menu } from "@/components/icons";
import { HEADER_OFFSET } from "@/components/providers/SmoothScroll";
import { contact, nav } from "@/content/site";
import { cn } from "@/lib/cn";

/**
 * Charcoal header from V3. Sticky; slides away while scrolling down past the
 * hero and returns on any scroll up, so it never covers content being read.
 */
export function Header() {
  const [hidden, setHidden] = useState(false);
  const [raised, setRaised] = useState(false);
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const lenis = useLenis();

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setRaised(y > 8);
      if (Math.abs(y - last) > 6) {
        setHidden(y > last && y > 640);
        last = y;
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const openMenu = () => {
    dialogRef.current?.showModal();
    setOpen(true);
    lenis?.stop();
  };
  const closeMenu = () => dialogRef.current?.close();

  const goTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    closeMenu();
    if (!lenis) return;
    e.preventDefault();
    lenis.start();
    lenis.scrollTo(href, { offset: -HEADER_OFFSET });
  };

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-40 bg-surface-deep text-on-deep transition-[transform,box-shadow] duration-500 ease-(--ease-out-expo)",
          hidden && !open && "-translate-y-full",
          raised && "shadow-[0_8px_24px_rgb(0_0_0/0.18)]",
        )}
      >
        <div className="wrap flex h-20 items-center justify-between gap-8">
          <a href="#top" aria-label="SkyBuild — home" className="block shrink-0">
            <Image
              src={asset("/brand/skybuild-logo-white.svg")}
              alt="SkyBuild"
              width={331}
              height={78}
              priority
              className="h-9 w-auto sm:h-11"
            />
          </a>

          <nav aria-label="Main" className="hidden items-center gap-8 text-body font-medium lg:flex">
            {nav.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="relative py-2 text-on-deep transition-colors hover:text-brand-text-inverse after:absolute after:inset-x-0 after:bottom-0.5 after:h-0.5 after:origin-left after:scale-x-0 after:bg-brand after:transition-transform after:duration-300 hover:after:scale-x-100"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-5">
            <a
              href="#"
              lang="ar"
              className="hidden font-arabic text-body text-on-deep transition-colors hover:text-brand-text-inverse sm:inline"
            >
              العربية
            </a>
            <a
              href="#quote"
              className="group hidden h-12 items-center gap-2.5 rounded-sm bg-brand px-6 text-body font-medium whitespace-nowrap text-on-brand transition-colors hover:bg-brand-strong sm:inline-flex"
            >
              Send your list
              <ArrowUpRight size={14} strokeWidth={2} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <button
              type="button"
              onClick={openMenu}
              aria-label="Open menu"
              className="grid size-12 place-items-center rounded-sm border border-white/25 text-on-deep transition-colors hover:border-brand lg:hidden"
            >
              <Menu size={20} />
            </button>
          </div>
        </div>
      </header>

      <dialog
        ref={dialogRef}
        onClose={() => {
          setOpen(false);
          lenis?.start();
        }}
        aria-label="Menu"
        className="m-0 h-dvh max-h-none w-full max-w-none bg-surface-deep p-0 text-on-deep backdrop:bg-transparent open:flex open:flex-col"
      >
        <div className="wrap flex h-20 shrink-0 items-center justify-between">
          <Image src={asset("/brand/skybuild-logo-white.svg")} alt="" width={331} height={78} className="h-9 w-auto" />
          <button
            type="button"
            onClick={closeMenu}
            aria-label="Close menu"
            className="grid size-12 place-items-center rounded-sm border border-white/25"
          >
            <Close size={20} />
          </button>
        </div>
        <nav aria-label="Mobile" className="wrap flex flex-1 flex-col justify-center gap-1">
          {nav.map((l, i) => (
            <a
              key={l.href}
              href={l.href}
              onClick={(e) => goTo(e, l.href)}
              className="flex items-baseline gap-4 border-b border-line-inverse py-4 text-heading-l font-medium"
            >
              <span className="text-body text-brand">{String(i + 1).padStart(2, "0")}</span>
              {l.label}
            </a>
          ))}
        </nav>
        <div className="wrap flex shrink-0 flex-col gap-4 pb-10">
          <a
            href="#quote"
            onClick={(e) => goTo(e, "#quote")}
            className="inline-flex h-14 items-center justify-center gap-2.5 rounded-sm bg-brand text-lead font-medium text-on-brand"
          >
            Send your list <ArrowUpRight size={15} />
          </a>
          <div className="flex justify-between text-body text-on-deep-muted">
            <a href={contact.phoneHref}>{contact.phone}</a>
            <a href="#" lang="ar" className="font-arabic">
              العربية
            </a>
          </div>
        </div>
      </dialog>
    </>
  );
}
