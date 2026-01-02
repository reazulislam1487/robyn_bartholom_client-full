import BaseHeading from "@/common/BaseHeading";
import CommonWrapper from "@/common/CommonWrapper";
import { useGetReviewsWithPaginationQuery } from "@/redux/features/reviews/review.api";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { useState } from "react";

const TestimonialsSection = () => {
    const { data: reviews } = useGetReviewsWithPaginationQuery(undefined);

    const testimonials = reviews?.data?.data || [];

    const [startIndex, setStartIndex] = useState(0);
    const visibleCount = 3;

    // Prevent errors when empty
    if (testimonials.length === 0) {
        return null;
    }

    const safeLength = testimonials.length;

    const handlePrev = () => {
        setStartIndex((prev) => (prev - 1 + safeLength) % safeLength);
    };

    const handleNext = () => {
        setStartIndex((prev) => (prev + 1) % safeLength);
    };

    // For seamless looping
    const loopedTestimonials = [...testimonials, ...testimonials, ...testimonials];

    const visibleTestimonials = loopedTestimonials.slice(
        startIndex,
        startIndex + visibleCount
    );

    return (
        <section className="bg-[#F9FAFB] py-12 md:py-20">
            <CommonWrapper>
                <div className="mx-auto">
                    <div className="text-center max-w-2xl mb-8 md:mb-12 mx-auto">
                        <BaseHeading
                            title="What Industry Professionals Say"
                            description="Trusted by producers, directors, and writers"
                        />
                    </div>

                    <div className="relative">
                        <div className="grid md:grid-cols-3 gap-6">
                            {visibleTestimonials.map((testimonial, idx) => (
                                <div
                                    key={idx}
                                    className="bg-white shadow-[0_10px_15px_-3px_rgba(0,0,0,0.1),0_4px_6px_-4px_rgba(0,0,0,0.1)] p-6 rounded-xl md:p-12 transition-shadow hover:shadow-2xl"
                                >
                                    <div className="flex text-yellow-500 mb-4">
                                        {Array.from({ length: Number(testimonial.rating || 0) }).map((_, i) => (
                                            <Star key={i} size={24} fill="currentColor" />
                                        ))}
                                    </div>

                                    <p className="text-sm sm:text-lg text-gray-700 mb-6 italic line-clamp-3">
                                        "{testimonial.yourReview}"
                                    </p>

                                    <div>
                                        <p className="font-medium text-gray-900">
                                            {testimonial.name}
                                        </p>
                                        <p className="text-sm text-gray-600">
                                            {testimonial.role}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Carousel Navigation */}
                        {safeLength > 1 && (
                            <div className="flex justify-center gap-4 mt-6">
                                <button
                                    onClick={handlePrev}
                                    className="p-2 bg-gray-300 hover:bg-gray-400 rounded-full transition cursor-pointer"
                                >
                                    <ChevronLeft size={20} />
                                </button>

                                <button
                                    onClick={handleNext}
                                    className="p-2 bg-gray-300 hover:bg-gray-400 rounded-full transition cursor-pointer"
                                >
                                    <ChevronRight size={20} />
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </CommonWrapper>
        </section>
    );
};

export default TestimonialsSection;
