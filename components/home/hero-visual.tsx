"use client";

import { lazy, Suspense } from "react";
import Image from "@/components/shared/image";

const Scene = lazy(() => import("./hero-scene").then(mod => ({ default: mod.HeroScene })));
export function HeroVisual({ compact = false, contained = false }: { compact?: boolean; contained?: boolean }) { return <Suspense fallback={<div className="orb-fallback" aria-hidden="true"><Image src="/logo-mark.png" alt="" width={512} height={451}/></div>}><Scene compact={compact} contained={contained} /></Suspense>; }
