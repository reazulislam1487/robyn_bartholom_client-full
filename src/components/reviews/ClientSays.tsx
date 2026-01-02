import CommonWrapper from '@/common/CommonWrapper';
import { ArrowRight, Star } from 'lucide-react';
import clone from "@/assets/icon/clone.svg";
import { useGetReviewsWithoutPaginationQuery } from '@/redux/features/reviews/review.api';
import Loader from '../Loader';
import { useState } from 'react';

const ClientSays = () => {
  const { data: reviews, isLoading } = useGetReviewsWithoutPaginationQuery(undefined);
  const testimonials = reviews?.data.data || [];
  const [visibleCount, setVisibleCount] = useState(6);

  if (isLoading) {
    return <Loader />
  }

  return (
    <div className="w-full bg-bgGrayBlue py-12 md:py-20">
      <CommonWrapper>
        <div className="mx-auto">
          <h2 className="text-xl md:text-[32px] font-semibold text-center mb-12 text-gray-900 ">
            What Clients Say
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {testimonials.slice(0, visibleCount).map((testimonial) => (
              <div
                key={testimonial._id}
                className="shadow-[0_10px_15px_-3px_rgba(0,0,0,0.10),0_4px_6px_-4px_rgba(0,0,0,0.10)] rounded-xl p-6 flex flex-col bg-white transition-shadow duration-300 hover:shadow-2xl"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex gap-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-5 h-5 fill-yellow-400 text-yellow-500"
                      />
                    ))}
                  </div>
                  <span className="bg-blue-500 text-white text-xs font-semibold px-3 py-1 rounded-full">
                    Verified
                  </span>
                </div>

                <div className="mb-4">
                  <img src={clone} alt="" className="w-6 h-6" />
                </div>

                <p className="text-gray-600 text-sm md:text-base leading-relaxed mb-6 italic grow">
                  "{testimonial.yourReview}"
                </p>

                <div className="mt-auto border-t border-gray-200 pt-4 flex flex-col gap-1">
                  <p className="font-medium text-gray-900 text-base">
                    {testimonial.name}
                  </p>
                  <p className="text-gray-500 text-sm">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Load More Button */}
        {visibleCount < testimonials.length && (
          <div className="flex justify-center mt-10">
            <button
              onClick={() => setVisibleCount((prev) => prev + 6)}
              className="text-black border border-blue-500 hover:text-blue-700 font-medium flex items-center gap-2 px-6 py-2 rounded-lg cursor-pointer"
            >
              SEE ALL <ArrowRight size={18} />
            </button>
          </div>
        )}
      </CommonWrapper>
    </div >
  );
};

export default ClientSays;
