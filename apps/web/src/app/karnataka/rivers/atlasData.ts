import base from "./waterways.json";
import tributaries from "./tributaries.json";

export const water = {...base, rivers: [...base.rivers, ...tributaries]};
export const systems = Array.from(new Set(water.rivers.map(r => r.system)));
