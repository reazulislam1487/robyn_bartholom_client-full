import BaseHeading from "@/common/BaseHeading";
import CommonWrapper from "@/common/CommonWrapper";
import { ArrowRight } from "lucide-react";
import { Button } from "../ui/button";
import { useGetThreeBlogsQuery } from "@/redux/features/blog/blog.api";
import { Link } from "react-router-dom";


// type Insight = {
//   image: string;
//   date: string;
//   title: string;
//   description: string;
// };

const InsightsSection = () => {
  const { data: blogs } = useGetThreeBlogsQuery(undefined);

  const formatDate = (date: string) =>
    new Date(date).toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
    });

  return (
    <section className="py-12 md:py-20 bg-white">
      <CommonWrapper>
        <div className="mx-auto">
          {/* Heading and Button */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 md:mb-12 gap-4 md:gap-0">
            <BaseHeading title="Insights & Experience" description="From the field to the screen" />
            <Link to="/blogs">
              <Button className="text-black border border-blue-500 hover:text-blue-700 font-medium flex items-center gap-2 cursor-pointer">
                READ ALL POSTS <ArrowRight size={18} />
              </Button>
            </Link>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {blogs?.data.map((item, idx) => (
              <div key={idx} className="group bg-white rounded-xl overflow-hidden border border-gray-200 transition cursor-pointer flex flex-col">
                {/* Image */}
                <div className="w-full h-48 sm:h-56 md:h-64 overflow-hidden">
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>

                {/* Content */}
                <div className="p-4 sm:p-6 flex flex-col flex-1">
                  <span className="text-xs sm:text-sm text-[#62748E] mb-1.5">{formatDate(item.createdAt)}</span>
                  <h3 className="text-sm sm:text-base font-semibold mb-2 sm:mb-3 line-clamp-1">{item.title}</h3>
                  <p className="text-pcolor-gray text-xs sm:text-sm line-clamp-2">{item.content}</p>
                  <button className="text-blue-600 hover:text-green-600 flex items-center gap-1 text-sm sm:text-base mt-4 cursor-pointer">
                    Read More <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </CommonWrapper>
    </section>
  );
};

export default InsightsSection;
