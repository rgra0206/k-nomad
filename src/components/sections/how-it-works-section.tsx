import { Search, BarChart3, PenLine } from "lucide-react";
import { Button } from "@/components/ui/button";

const STEPS = [
  {
    step: "01",
    icon: Search,
    title: "도시 탐색",
    description:
      "전국 32개 도시를 생활비, 인터넷 속도, 카페 수 등 다양한 조건으로 필터링하고 비교해보세요.",
    color: "bg-emerald-50 text-emerald-600",
    border: "border-emerald-100",
  },
  {
    step: "02",
    icon: BarChart3,
    title: "점수 비교",
    description:
      "안전도, 인터넷 환경, 외국인 친화도 등 노마드에게 중요한 지표를 한눈에 비교할 수 있어요.",
    color: "bg-teal-50 text-teal-600",
    border: "border-teal-100",
  },
  {
    step: "03",
    icon: PenLine,
    title: "리뷰 작성",
    description:
      "직접 살아본 경험을 공유해주세요. 당신의 솔직한 후기가 다음 노마드의 의사결정에 도움이 됩니다.",
    color: "bg-cyan-50 text-cyan-600",
    border: "border-cyan-100",
  },
];

export default function HowItWorksSection() {
  return (
    <section className="bg-white py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* 헤더 */}
        <div className="mb-12 text-center">
          <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">
            노마드코리아를 이렇게 활용하세요 ✨
          </h2>
          <p className="mt-3 text-gray-500">
            3단계로 나에게 맞는 도시를 찾고, 커뮤니티에 기여해보세요
          </p>
        </div>

        {/* 스텝 카드 */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
          {STEPS.map((step, idx) => (
            <div key={step.step} className="relative flex flex-col gap-4">
              {/* 연결선 (마지막 제외) */}
              {idx < STEPS.length - 1 && (
                <div className="absolute left-full top-10 hidden h-0.5 w-full -translate-y-1/2 bg-gradient-to-r from-gray-200 to-transparent sm:block" />
              )}

              <div
                className={`rounded-2xl border p-6 ${step.border} transition-all hover:shadow-md`}
              >
                <div className="mb-4 flex items-center justify-between">
                  <div className={`rounded-xl p-3 ${step.color}`}>
                    <step.icon className="h-6 w-6" />
                  </div>
                  <span className="text-4xl font-black text-gray-100">
                    {step.step}
                  </span>
                </div>
                <h3 className="mb-2 text-base font-bold text-gray-900">
                  {step.title}
                </h3>
                <p className="text-sm leading-relaxed text-gray-500">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA 버튼 */}
        <div className="mt-12 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
          <Button
            size="lg"
            className="w-full gap-2 bg-emerald-500 text-white hover:bg-emerald-600 sm:w-auto"
          >
            <Search className="h-4 w-4" />
            도시 탐색하기
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="w-full gap-2 border-emerald-200 text-emerald-700 hover:bg-emerald-50 sm:w-auto"
          >
            <PenLine className="h-4 w-4" />
            리뷰 작성하기
          </Button>
        </div>
      </div>
    </section>
  );
}
