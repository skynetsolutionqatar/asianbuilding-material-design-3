import { Brands } from "@/components/sections/Brands";
import { Footer } from "@/components/sections/Footer";
import { Header } from "@/components/sections/Header";
import { Hero } from "@/components/sections/Hero";
import { ProductIndex } from "@/components/sections/ProductIndex";
import { Quote } from "@/components/sections/Quote";
import { Statement } from "@/components/sections/Statement";
import { Supply } from "@/components/sections/Supply";
import { Ticker } from "@/components/sections/Ticker";
import { Visit } from "@/components/sections/Visit";
import { WhyAbm } from "@/components/sections/WhyAbm";

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only z-50 rounded-sm bg-brand px-4 py-2 text-on-brand focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Ticker />
        <Statement />
        <ProductIndex />
        <WhyAbm />
        <Supply />
        <Brands />
        <Visit />
        <Quote />
      </main>
      <Footer />
    </>
  );
}
