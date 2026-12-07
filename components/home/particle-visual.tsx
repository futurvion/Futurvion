"use client";

import { lazy, Suspense } from "react";

const Field = lazy(() => import("./particle-field").then(m => ({ default: m.ParticleField })));
export function ParticleVisual() { return <Suspense fallback={null}><Field /></Suspense>; }
