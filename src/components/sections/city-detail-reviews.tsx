'use client';

import { MessageCircle } from "lucide-react";
import LikeDislikeButtons from "@/components/ui/like-dislike-buttons";
import { REVIEWS } from "@/data/mock-data";

interface CityDetailReviewsProps {
  cityId: string;
}

export default function CityDetailReviews({ cityId }: CityDetailReviewsProps) {
  const reviews = REVIEWS.filter((r) => r.cityId === cityId);

  return (
    <section>
      <h2 className="mb-4 text-base font-bold text-gray-900">
        리뷰 {reviews.length > 0 && <span className="text-emerald-500">{reviews.length}</span>}
      </h2>

      {reviews.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-gray-200 bg-gray-50 py-12 text-center">
          <MessageCircle className="h-8 w-8 text-gray-300" />
          <p className="text-sm text-gray-400">아직 등록된 리뷰가 없습니다.</p>
        </div>
      ) : (
        <ul className="flex flex-col gap-4">
          {reviews.map((review) => (
            <li
              key={review.id}
              className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm"
            >
              <div className="mb-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-100 text-xs font-bold text-emerald-700">
                    {review.author[0].toUpperCase()}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">{review.author}</p>
                    <p className="text-xs text-gray-400">{review.stayDuration} 거주 · {review.createdAt}</p>
                  </div>
                </div>
              </div>

              <p className="mb-3 text-sm leading-relaxed text-gray-700">{review.content}</p>

              {review.goodTags.length > 0 && (
                <div className="mb-2 flex flex-wrap gap-1.5">
                  {review.goodTags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-700"
                    >
                      👍 {tag}
                    </span>
                  ))}
                </div>
              )}

              {review.badTags.length > 0 && (
                <div className="mb-3 flex flex-wrap gap-1.5">
                  {review.badTags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-red-50 px-2.5 py-0.5 text-xs font-medium text-red-600"
                    >
                      👎 {tag}
                    </span>
                  ))}
                </div>
              )}

              <div className="border-t border-gray-50 pt-3">
                <LikeDislikeButtons
                  initialLikes={review.likes}
                  initialDislikes={review.dislikes}
                />
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
