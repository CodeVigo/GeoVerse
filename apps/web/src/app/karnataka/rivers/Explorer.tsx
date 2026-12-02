"use client";

import dynamic from "next/dynamic";
const RiverFlights=dynamic(()=>import("./RiverFlights"),{ssr:false,loading:()=> <p>Loading river explorer…</p>});
export default RiverFlights;
