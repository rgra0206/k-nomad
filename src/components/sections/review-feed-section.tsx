import Link from "next/link";
import { MessageSquare, ArrowRight, ThumbsUp, ThumbsDown } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { REVIEWS } from "@/data/mock-data";

export default function ReviewFeedSection() {
  return (
    <section className="bg-gray-50 py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* 헤더 */}
        <div className="mb-8 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50">
              <MessageSquare className="h-5 w-5 text-emerald-500" />
            </div>
            <h2 className="text-xl font-bold text-gray-900">방금 올라온 리뷰</h2>
          </div>
          <Link
            href="/reviews"
            className="flex items-center gap-1 text-sm font-medium text-emerald-600 hover:text-emerald-700"
          >
            전체 보기
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* 리뷰 카드 목록 */}
        <div className="space-y-3">
          {REVIEWS.map((review) => (
            <Link
              key={review.id}
              href={`/cities/${review.cityId}#reviews`}
              className="group flex gap-4 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition-all hover:border-emerald-100 hover:shadow-md"
            >
              {/* 아바타 */}
              <Avatar className="h-10 w-10 shrink-0">
                <AvatarFallback className="bg-emerald-100 text-emerald-700 text-sm font-semibold">
                  {review.author.slice(0, 2).toUpperCase()}
                </AvatarFallback>
              </Avatar>

              {/* 본문 */}
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-sm font-semibold text-gray-800">
                    {review.author}
                  </span>
                  <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-medium text-emerald-700">
                    🏙️ {review.cityName}
                  </span>
                  <span className="text-xs text-amber-400">
                    {"★".repeat(review.score)}
                  </span>
                  <span className="ml-auto text-xs text-gray-400">
                    {review.createdAt}
                  </span>
                </div>

                <p className="mt-1.5 line-clamp-2 text-sm text-gray-600">
                  &ldquo;{review.content}&rdquo;
                </p>

                {/* 태그 */}
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {review.goodTags.map((tag) => (
                    <span
                      key={tag}
                      className="flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-xs text-emerald-700"
                    >
                      <ThumbsUp className="h-2.5 w-2.5" />
                      {tag}
                    </span>
                  ))}
                  {review.badTags.map((tag) => (
                    <span
                      key={tag}
                      className="flex items-center gap-1 rounded-full bg-red-50 px-2 py-0.5 text-xs text-red-600"
                    >
                      <ThumbsDown className="h-2.5 w-2.5" />
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
