import water from "./waterways.json";

export type Point = [number, number];
export const distance = (a: Point, b: Point) => Math.hypot((a[0]-b[0])*0.96, a[1]-b[1]);
export const geographic = ([x,y]: number[]): Point => [73.4+x/97, 15.05-y/100];

export function track(points: Point[]) {
  const lengths = [0];
  for (let i=1; i<points.length; i++) lengths.push(lengths[i-1]+distance(points[i-1], points[i]));
  const total = lengths[lengths.length-1];
  function position(progress: number): Point {
    const at = Math.max(0, Math.min(1, progress))*total;
    let low=0, high=lengths.length-1;
    while (low<high) {
      const mid=(low+high)>>>1;
      if (lengths[mid]<at) low=mid+1; else high=mid;
    }
    if (!low) return points[0];
    const a=points[low-1], b=points[low];
    const t=(at-lengths[low-1])/(lengths[low]-lengths[low-1] || 1);
    return [a[0]+(b[0]-a[0])*t, a[1]+(b[1]-a[1])*t];
  }
  function nearest(point: Point) {
    let best=0;
    points.forEach((p,i)=>{if(distance(p,point)<distance(points[best],point)) best=i;});
    return {point:points[best], progress:lengths[best]/total};
  }
  return {points,total,position,nearest};
}

// CWC paths can contain parallel channels and disconnected clipped reaches.
// Draw every channel, but fly a single connected course from upstream to outlet.
function longestCourse(lines: Point[][]) {
  const incoming = new Map<string,number[]>();
  lines.forEach((line,i)=>{
    const key=line[line.length-1].join(",");
    incoming.set(key,[...(incoming.get(key)??[]),i]);
  });
  const lengths=lines.map(line=>track(line).total);
  function upstream(i:number, seen:Set<number>): {length:number; indices:number[]} {
    const visited=new Set(seen).add(i);
    let best:{length:number;indices:number[]}={length:0,indices:[]};
    for (const j of incoming.get(lines[i][0].join(","))??[]) {
      if(visited.has(j)) continue;
      const candidate=upstream(j,visited);
      if(candidate.length>best.length) best=candidate;
    }
    return {length:best.length+lengths[i],indices:[...best.indices,i]};
  }
  const best=lines.map((_,i)=>upstream(i,new Set())).sort((a,b)=>b.length-a.length)[0];
  return best.indices.flatMap((i,n)=>n?lines[i].slice(1):lines[i]);
}

export const rivers=water.rivers.map(r=>{
  const lines=r.path.slice(1).split("M").map(s=>s.trim().split(/\s+/).map(p=>geographic(p.split(",").map(Number))));
  const course=longestCourse(lines);
  // The longest Krishna reach in the atlas is digitised east to west.
  if(r.name==="Krishna" && course[0][0]>course[course.length-1][0]) course.reverse();
  return {name:r.name,parent:r.parent,lines,route:track(course),junction:r.end.length?geographic(r.end):null};
});
export const dams=water.dams.map(d=>({name:d.name,river:d.river,point:geographic(d.point)}));
export const byName=(name:string)=>rivers.find(r=>r.name===name)!;
export function family(name:string):typeof rivers {
  return [byName(name),...rivers.filter(r=>r.parent===name).flatMap(r=>family(r.name))];
}
