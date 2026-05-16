"use client";

import dynamic from "next/dynamic";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import LayerSection from "@/components/LayerSection";
import StackInterlude from "@/components/StackInterlude";
import Closing from "@/components/Closing";
import { layers } from "@/content/layers";

const BackgroundCanvas = dynamic(() => import("@/components/BackgroundCanvas"), {
  ssr: false,
});

export default function Page() {
  return (
    <>
      <BackgroundCanvas />
      <Nav />
      <main className="relative">
        <Hero />
        {layers.map((layer, i) => (
          <LayerSection key={layer.id} layer={layer} idx={i} />
        ))}
        <StackInterlude />
        <Closing />
      </main>
    </>
  );
}
