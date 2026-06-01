import { Building2, Users, MessageSquare } from "lucide-react";
import { STATS } from "@/data/mock-data";

const stats = [
  {
    icon: Building2,
    value: STATS.cityCount,
    unit: "개",
    label: "등록 도시",
    color: "text-emerald-500",
    bg: "bg-emerald-50",
  },
  {
    icon: Users,
    value: STATS.memberCount.toLocaleString(),
    unit: "명",
    label: "누적 회원",
    color: "text-teal-500",
    bg: "bg-teal-50",
  },
  {
    icon: MessageSquare,
    value: STATS.reviewCount.toLocaleString(),
    unit: "개",
    label: "누적 리뷰",
    color: "text-cyan-500",
    bg: "bg-cyan-50",
  },
];

export default function StatsBar() {
  return (
    <section className="border-b bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-3 divide-x">
          {stats.map(({ icon: Icon, value, unit, label, color, bg }) => (
            <div
              key={label}
              className="flex flex-col items-center gap-3 py-8 sm:flex-row sm:justify-center"
            >
              <div className={`rounded-xl p-2.5 ${bg}`}>
                <Icon className={`h-5 w-5 ${color}`} />
              </div>
              <div className="text-center sm:text-left">
                <p className="text-2xl font-bold tabular-nums text-gray-900">
                  {value}
                  <span className="ml-0.5 text-base font-medium text-gray-500">
                    {unit}
                  </span>
                </p>
                <p className="text-sm text-gray-500">{label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
