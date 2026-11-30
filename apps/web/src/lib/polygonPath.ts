type Tx = (longitude: number) => number;

function ringToPath(ring: number[][], tx: Tx): string {
  return (
    ring
      .map((pt, i) => `${i === 0 ? "M" : "L"}${tx(pt[0]).toFixed(2)} ${(-pt[1]).toFixed(2)}`)
      .join(" ") + " Z"
  );
}

export function geomToPath(geom: { type: string; coordinates: unknown }, tx: Tx = (lng) => lng): string {
  if (geom.type === "Polygon") {
    return (geom.coordinates as number[][][]).map((r) => ringToPath(r, tx)).join(" ");
  }
  if (geom.type === "MultiPolygon") {
    return (geom.coordinates as number[][][][]).flat().map((r) => ringToPath(r, tx)).join(" ");
  }
  return "";
}
