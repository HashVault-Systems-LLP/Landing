// Generates public/globe/land.json: evenly spaced [lat, lng] points that fall on land,
// for the dotted globe on the Products page. Run with `bun scripts/globe-points.ts`.
import { geoContains } from "d3-geo";
import { mkdirSync, writeFileSync } from "node:fs";
import { feature } from "topojson-client";
import type { GeometryCollection, Topology } from "topojson-specification";
import land110 from "world-atlas/land-110m.json" with { type: "json" };

const topology = land110 as unknown as Topology<{ land: GeometryCollection }>;
const land = feature(topology, topology.objects.land);

// Fibonacci sphere: N points spread evenly over the surface, then keep the ones on land.
const N = 26000;
const golden = Math.PI * (3 - Math.sqrt(5));
const points: [number, number][] = [];
for (let i = 0; i < N; i++) {
  const y = 1 - (i / (N - 1)) * 2;
  const lat = (Math.asin(y) * 180) / Math.PI;
  const lng = (((((i * golden * 180) / Math.PI) % 360) + 540) % 360) - 180;
  // Antarctica is a solid band at this resolution; leave it out so the globe reads cleaner.
  if (lat < -58) continue;
  if (geoContains(land, [lng, lat]))
    points.push([Math.round(lat * 10) / 10, Math.round(lng * 10) / 10]);
}

mkdirSync("public/globe", { recursive: true });
writeFileSync("public/globe/land.json", JSON.stringify(points));
console.log(`${points.length} land points`);
