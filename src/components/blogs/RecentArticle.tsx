import BaseHeading from "@/common/BaseHeading";
import CommonWrapper from "@/common/CommonWrapper";
import { useGetAllBlogsQuery } from "@/redux/features/blog/blog.api";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import { useState, useMemo } from "react";
import Loader from "../Loader";

const RecentArticle = () => {
  const { data: articlesResponse, isLoading } = useGetAllBlogsQuery(undefined);
  const [visibleCount, setVisibleCount] = useState(6); // show 6 at first

  // Sort latest articles first
  const sortedArticles = useMemo(() => {
    const list = articlesResponse?.data || [];
    return [...list].sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }, [articlesResponse]);

  if (isLoading) return <Loader />;

  // Slice only visible amount
  const visibleArticles = sortedArticles.slice(0, visibleCount);

  const formatDate = (date: string) =>
    new Date(date).toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
    });

  return (
    <div className="bg-bgGrayBlue py-12 md:py-20">
      <CommonWrapper>
        <div className="pb-6">
          <BaseHeading title="Recent Articles" />
        </div>

        {/* Articles */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {visibleArticles.map((article) => (
            <div
              key={article._id}
              className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow duration-300 flex flex-col"
            >
              {/* Image */}
              <div className="overflow-hidden rounded-t-xl">
                <img
                  src={article.imageUrl}
                  alt={article.title}
                  className="w-full h-52 sm:h-64 md:h-56 lg:h-60 object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              {/* Content */}
              <div className="p-5 md:p-6 flex flex-col grow space-y-3">
                <span className="bg-gray-100 w-fit border border-gray-200 text-gray-800 px-3 py-1 rounded-full text-xs font-medium inline-block">
                  {article.category}
                </span>

                <h3 className="text-lg md:text-xl font-medium text-gray-900">
                  {article.title}
                </h3>

                <p className="text-sm text-gray-600 leading-relaxed line-clamp-3">
                  {article.content}
                </p>

                {/* Date & Read Time */}
                <div className="flex flex-col sm:flex-row sm:items-center text-gray-500 text-sm mt-1 sm:mt-2 gap-2 sm:gap-4">
                  <div className="flex items-center">
                    <Calendar className="h-4 w-4 mr-1" />
                    <span>{formatDate(article.createdAt)}</span>
                  </div>
                  <div className="flex items-center">
                    <Clock className="h-4 w-4 mr-1" />
                    <span>{article.readTime}</span>
                  </div>
                </div>

                {/* Read More */}
                <a
                  href="#"
                  className="flex justify-between items-center text-blue-600 font-semibold text-base mt-auto transition-colors"
                >
                  <span className="hover:text-green-600">Read More</span>
                  <ArrowRight className="w-5 h-5 hover:text-green-600" />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Load More Button */}
        {visibleCount < sortedArticles.length && (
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
    </div>
  );
};

export default RecentArticle;







// import BaseHeading from "@/common/BaseHeading";
// import CommonWrapper from "@/common/CommonWrapper";
// import { useGetAllBlogsQuery } from "@/redux/features/blog/blog.api";
// import { ArrowRight, Calendar, Clock } from "lucide-react";

// const RecentArticle = () => {
// const { data: articles } = useGetAllBlogsQuery();
// console.log(articles?.data);

// const formatDate = (date: string) =>
//     new Date(date).toLocaleDateString("en-US", {
//       month: "long",
//       day: "numeric",
//       year: "numeric",
//     });

//   return (
//     <div className="bg-bgGrayBlue py-12 md:py-20">
//       <CommonWrapper>
//         <div className="pb-6">
//           <BaseHeading title="Recent Articles" />
//         </div>

//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
//           {articles?.data.map((article) => (
//             <div
//               key={article._id}
//               className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow duration-300 flex flex-col"
//             >
//               {/* Image */}
//               <div className="overflow-hidden rounded-t-xl">
//                 <img
//                   src={article.imageUrl}
//                   alt={article.title}
//                   className="w-full h-52 sm:h-64 md:h-56 lg:h-60 object-cover group-hover:scale-105 transition-transform duration-300"
//                 />
//               </div>

//               {/* Content */}
//               <div className="p-5 md:p-6 flex flex-col grow space-y-3">
//                 <span className="bg-gray-100 w-fit border border-gray-200 text-gray-800 px-3 py-1 rounded-full text-xs font-medium inline-block">
//                   {article.category}
//                 </span>

//                 <h3 className="text-lg md:text-xl font-medium text-gray-900">
//                   {article.title}
//                 </h3>

//                 <p className="text-sm text-gray-600 leading-relaxed line-clamp-3">
//                   {article.content}
//                 </p>

//                 {/* Date & Read Time */}
//                 <div className="flex flex-col sm:flex-row sm:items-center text-gray-500 text-sm mt-1 sm:mt-2 gap-2 sm:gap-4">
//                   <div className="flex items-center">
//                     <Calendar className="h-4 w-4 mr-1" />
//                     <span>{formatDate(article.createdAt)}</span>
//                   </div>
//                   <div className="flex items-center">
//                     <Clock className="h-4 w-4 mr-1" />
//                     <span>{article.readTime}</span>
//                   </div>
//                 </div>

//                 {/* Read More */}
//                 <a
//                   href="#"
//                   className="flex justify-between items-center text-blue-600 font-semibold text-base mt-auto hover:text-gray-700 transition-colors"
//                 >
//                   <span>Read More</span>
//                   <ArrowRight className="w-5 h-5" />
//                 </a>
//               </div>
//             </div>
//           ))}
//         </div>
//       </CommonWrapper>
//     </div>
//   );
// };

// export default RecentArticle;
