import profiles from "./areaProfiles.json";

export function AreaInfo({name}:{name:string}){
  const profile=profiles[name as keyof typeof profiles];
  if(!profile)return null;
  return <div className="space-y-2 text-sm">
    <dl className="space-y-2">
      {[
        ["District",profile.district],
        ["Wildlife",profile.wildlife],
        ["What makes it special",profile.speciality],
        ["Nearby mapped rivers",profile.nearby]
      ].map(([label,value])=><div key={label}><dt className="font-semibold">{label}</dt><dd>{value}</dd></div>)}
    </dl>
    <a className="text-brand-400 underline" href={profile.source} target="_blank" rel="noreferrer">Place reference</a>
  </div>;
}
