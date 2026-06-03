'use client';

import { useState } from "react";
import { ThumbsUp, ThumbsDown } from "lucide-react";

interface LikeDislikeButtonsProps {
  initialLikes: number;
  initialDislikes: number;
}

export default function LikeDislikeButtons({
  initialLikes,
  initialDislikes,
}: LikeDislikeButtonsProps) {
  const [liked, setLiked] = useState(false);
  const [disliked, setDisliked] = useState(false);
  const [likes, setLikes] = useState(initialLikes);
  const [dislikes, setDislikes] = useState(initialDislikes);

  function handleLike() {
    if (liked) {
      setLiked(false);
      setLikes((n) => n - 1);
    } else {
      setLiked(true);
      setLikes((n) => n + 1);
      if (disliked) {
        setDisliked(false);
        setDislikes((n) => n - 1);
      }
    }
  }

  function handleDislike() {
    if (disliked) {
      setDisliked(false);
      setDislikes((n) => n - 1);
    } else {
      setDisliked(true);
      setDislikes((n) => n + 1);
      if (liked) {
        setLiked(false);
        setLikes((n) => n - 1);
      }
    }
  }

  return (
    <div className="flex items-center gap-3">
      <button
        onClick={handleLike}
        className="flex items-center gap-1 text-xs transition-colors hover:opacity-80"
        aria-label="좋아요"
        aria-pressed={liked}
      >
        <ThumbsUp
          className={`h-4 w-4 transition-colors ${liked ? "fill-emerald-500 text-emerald-500" : "text-gray-400"}`}
        />
        <span className={liked ? "text-emerald-500 font-semibold" : "text-gray-400"}>
          {likes}
        </span>
      </button>
      <button
        onClick={handleDislike}
        className="flex items-center gap-1 text-xs transition-colors hover:opacity-80"
        aria-label="싫어요"
        aria-pressed={disliked}
      >
        <ThumbsDown
          className={`h-4 w-4 transition-colors ${disliked ? "fill-red-500 text-red-500" : "text-gray-400"}`}
        />
        <span className={disliked ? "text-red-500 font-semibold" : "text-gray-400"}>
          {dislikes}
        </span>
      </button>
    </div>
  );
}
