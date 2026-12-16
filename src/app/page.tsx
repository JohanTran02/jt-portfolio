"use client";

import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";

gsap.registerPlugin(useGSAP);

export default function Home() {
  return (
    <main className="relative flex h-lvh flex-col">
      <div className="flex h-full flex-col items-center justify-center">
        <div className="flex w-full items-baseline text-center text-nowrap">
          <h4 className="flex-1 font-normal italic">Fullstack developer</h4>
          <h1 className="flex-1">
            <span className="italic">J</span>ohan{" "}
            <span className="italic">T</span>ran
          </h1>
          <h4 className="flex-1 font-normal italic">Sweden</h4>
        </div>
      </div>
    </main>
  );
}