import Image from "next/image";
import { asset } from "@/lib/asset";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHead } from "@/components/ui/SectionHead";
import { brands } from "@/content/site";

/** "05 — Brands": ruled logo grid on charcoal. */
export function Brands() {
  return (
    <section id="brands" className="sec bg-surface-deep text-on-deep">
      <div className="wrap flex flex-col gap-12">
        <SectionHead
          tone="deep"
          label="05 — Brands"
          title={
            <>
              Names you know.
              <br />
              <span className="text-on-deep-subtle">Stock you can trust.</span>
            </>
          }
          aside={
            <p className="m-0 max-w-[360px] text-body text-on-deep-muted">
              Every product we sell comes from the manufacturer or an authorised distributor.
            </p>
          }
        />

        <Reveal
          as="ul"
          stagger={0.04}
          y={16}
          className="m-0 grid list-none grid-cols-2 border-t border-l border-line-inverse p-0 sm:grid-cols-3 lg:grid-cols-5"
        >
          {brands.map((b) => (
            <li
              key={b.slug}
              className="group grid h-[120px] place-items-center border-r border-b border-line-inverse px-6 transition-colors duration-300 hover:bg-surface-deep-2"
            >
              <Image
                src={asset(b.src)}
                alt={b.name}
                width={220}
                height={60}
                className="logo-invert h-10 w-auto max-w-full opacity-60 transition-opacity duration-300 group-hover:opacity-100"
              />
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
