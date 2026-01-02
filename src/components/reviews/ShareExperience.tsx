/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import BaseHeading from "@/common/BaseHeading";
import { Rating } from '@smastrom/react-rating'
import '@smastrom/react-rating/style.css'
import CommonWrapper from "@/common/CommonWrapper";
import { useReviewCreateMutation } from "@/redux/features/reviews/review.api";
import { toast } from "sonner";

const reviewSchema = z.object({
  rating: z.number().min(1, "Please select a rating"),
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Enter a valid email"),
  role: z.string().optional(),
  yourReview: z.string().min(10, "Review must be at least 10 characters"),
});

type ReviewFormData = z.infer<typeof reviewSchema>;

const ShareExperience = () => {
  const [reviews] = useReviewCreateMutation();
  const [rating, setRating] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
    setValue,
  } = useForm<ReviewFormData>({
    resolver: zodResolver(reviewSchema),
  });

  const onSubmit = async(data: ReviewFormData) => {
    setIsSubmitting(true);
    try {
      const res =await reviews(data).unwrap();
      if (res.success === true) {
        toast.success(res.message);
      }
      reset();
      setRating(0);
    } catch (error: any) {
      toast.error(error?.data?.message || "An unknown error occurred.");
    }finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-white py-12 md:py-20">
      <CommonWrapper>
        <div className="text-center mb-10">
          <BaseHeading
            title="Share Your Experience"
            description="Your feedback helps others understand the value of authentic law enforcement consulting"
          />
        </div>
        <div className="max-w-3xl mx-auto p-6 bg-white rounded-2xl shadow-sm border border-gray-200">
          <h6 className="text-sm md:text-[16px] text-black font-semibold">Submit a Review</h6>
          <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-5">
            {/* Rating */}
            <div>
              <label className="text-sm font-medium text-gray-700">
                Your Rating <span className="text-red-500">*</span>
              </label>
              <div className="mt-2">
                <Rating
                  style={{ maxWidth: 180 }}
                  value={rating}
                  onChange={(value: number) => {
                    setRating(value);
                    setValue("rating", value);

                  }}
                  isRequired
                />
              </div>
              {errors.rating && (
                <p className="text-sm text-red-600 mt-1">
                  {errors.rating.message}
                </p>
              )}
            </div>

            {/* Name & Email */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-gray-700">
                  Your Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  placeholder="John Doe"
                  {...register("name")}
                  className="mt-2 w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:border-blue-600 focus:ring-1 focus:ring-blue-600 outline-none transition bg-gray-50"
                />
                {errors.name && (
                  <p className="text-sm text-red-600 mt-1">
                    {errors.name.message}
                  </p>
                )}
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700">
                  Email Address <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  placeholder="john@example.com"
                  {...register("email")}
                  className="mt-2 w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:border-blue-600 focus:ring-1 focus:ring-blue-600 outline-none transition bg-gray-50"
                />
                {errors.email && (
                  <p className="text-sm text-red-600 mt-1">
                    {errors.email.message}
                  </p>
                )}
              </div>
            </div>

            {/* Role / Position */}
            <div>
              <label className="text-sm font-medium text-gray-700">
                Your Role / Position
              </label>
              <input
                placeholder="e.g., Producer, Director, Writer"
                {...register("role")}
                className="mt-2 w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:border-blue-600 focus:ring-1 focus:ring-blue-600 outline-none transition bg-gray-50"
              />
            </div>

            {/* Review */}
            <div>
              <label className="text-sm font-medium text-gray-700">
                Your Review <span className="text-red-500">*</span>
              </label>
              <textarea
                rows={4}
                placeholder="Share your experience working with our team..."
                {...register("yourReview")}
                className="mt-2 w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:border-blue-600 focus:ring-1 focus:ring-blue-600 outline-none transition bg-gray-50 resize-none"
              />
              {errors.yourReview && (
                <p className="text-sm text-red-600 mt-1">
                  {errors.yourReview.message}
                </p>
              )}
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full py-2 md:py-3 bg-blue-600 text-white rounded-lg text-base font-semibold hover:bg-blue-700 transition cursor-pointer"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Submitting..." : "Submit Review"}
            </button>

            <p className="text-xs text-gray-500 text-center">
              * Required fields. Reviews will be published after approval.
            </p>
          </form>
        </div>
      </CommonWrapper>
    </div>
  );
};

export default ShareExperience;
