"use client";

import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";

type Props = {
  title: string;
  value: number;
  total?: number;
  description: string;
  color?: string;
};

export default function DashboardCard({
  title,
  value,
  total,
  description,
  color = "#22c55e",
}: Props) {
  const percentage = total ? (value / total) * 100 : value;

  return (
    <div className="rounded-2xl bg-zinc-900 p-6 shadow shadow-blue-950 hover:shadow-blue-950 hover:shadow-lg transition-all">
      <p className="text-sm text-zinc-400">{title}</p>

      <div className="mt-5 flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-white">
            {value}
            {total && <span className="text-base text-zinc-400">/{total}</span>}
          </h2>

          <p className="mt-2 text-zinc-300">{description}</p>
        </div>

        <div className="h-20 w-20">
          <CircularProgressbar
            value={percentage}
            text={`${Math.round(percentage)}%`}
            styles={buildStyles({
              pathColor: color,
              trailColor: "#27272a",
              textColor: "#fff",
            })}
          />
        </div>
      </div>
    </div>
  );
}
