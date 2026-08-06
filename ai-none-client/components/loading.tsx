 import { Cloud, Sun } from "lucide-react";


export default function WeatherSkeleton() {
  return (
 
<div className="flex h-[300px] flex-col  items-center justify-center rounded-3xl bg-zinc-900 overflow-hidden">
  <div className="relative h-32 w-40">

    <Cloud
      size={90}
      className="absolute left-0 text-zinc-400 animate-bounce"
    />

    <Sun
      size={60}
      className="absolute right-0 top-2 text-yellow-400 animate-pulse"
    />

  </div>

  <p className="mt-8 text-xl text-zinc-300">
    Updating Forecast...
  </p>
</div>
  );
}
