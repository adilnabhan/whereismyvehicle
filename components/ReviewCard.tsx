"use client";

import { Star } from "lucide-react";
import { Review } from "@/lib/types";
import { timeAgo } from "@/lib/utils";

interface ReviewCardProps {
  review: Review;
}

export default function ReviewCard({ review }: ReviewCardProps) {
  return (
    <div className="glass-card-light p-4 animate-fade-in">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-white font-bold text-sm">
            {review.userName
              .split(" ")
              .map((n) => n[0])
              .join("")}
          </div>
          <div>
            <h4 className="text-sm font-semibold text-white">
              {review.userName}
            </h4>
            <p className="text-xs text-slate-500">{timeAgo(review.createdAt)}</p>
          </div>
        </div>
        <div className="flex items-center gap-0.5">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              className={`w-4 h-4 ${
                i < review.stars
                  ? "text-amber-400 fill-amber-400"
                  : "text-slate-600"
              }`}
            />
          ))}
        </div>
      </div>
      <p className="text-sm text-slate-300 leading-relaxed">{review.comment}</p>
    </div>
  );
}
