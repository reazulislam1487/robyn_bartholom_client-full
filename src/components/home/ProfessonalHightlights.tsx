import CommonWrapper from "@/common/CommonWrapper";
import BaseHeading from "@/common/BaseHeading";
import { useGetFourPortfoliosQuery } from "@/redux/features/portfolio/portfolio.api";
import { useEffect } from "react";
import FullPageSpinner from "../FullPageSpinner";
import { Link } from "react-router-dom";

const ProfessionalHighlights = ({ onLoadingChange }: { onLoadingChange: (isLoading: boolean) => void }) => {
  const { data: portfolios, isLoading } = useGetFourPortfoliosQuery(undefined);

  useEffect(() => {
    onLoadingChange(isLoading);
  }, [isLoading, onLoadingChange]);

  if (isLoading) {
    return (
      <div className="w-full flex justify-center py-20">
        <FullPageSpinner />
      </div>
    );
  }

  return (
    <section className="py-10 sm:py-14 md:py-20 bg-bgGrayBlue">
      <CommonWrapper>
        <div className="mx-auto">
          {/* Heading Section */}
          <div className="text-center max-w-2xl mb-8 sm:mb-10 md:mb-12 mx-auto px-2">
            <BaseHeading
              title="Professional Highlights & Collaborations"
              description="Trusted by major networks and productions to bring authenticity and accuracy to law enforcement storytelling"
            />
          </div>

          {/* Highlights Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-4 gap-6">
            {portfolios?.data.map((item, idx) => (
              <div
                key={idx}
                className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition cursor-pointer"
              >
                <div className="relative overflow-hidden aspect-4/3">
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>

                <div className="p-4 sm:p-6">
                  <p className="text-[10px] sm:text-xs text-black bg-[#B6CCFC] px-2 py-1 w-fit rounded-lg mb-2">
                    {item.role}
                  </p>
                  <h3 className="text-sm sm:text-base font-semibold text-black mb-2">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Button */}
          <div className="text-center mt-8 sm:mt-10">
            <Link to="/portfolio" className="bg-blue-600 hover:bg-blue-700 text-white px-6 sm:px-8 py-3 rounded-lg text-sm sm:text-base font-medium transition cursor-pointer">
              View Full Portfolio
            </Link>
          </div>
        </div>
      </CommonWrapper>
    </section>
  );
};

export default ProfessionalHighlights;
