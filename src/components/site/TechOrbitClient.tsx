"use client";

import dynamic from "next/dynamic";

const TechOrbit = dynamic(() => import("./TechOrbit"), { ssr: false, loading: () => null });

export default function TechOrbitClient() {
  return <TechOrbit />;
}
