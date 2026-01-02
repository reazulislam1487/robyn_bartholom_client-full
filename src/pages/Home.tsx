
import { useEffect, useState } from "react";

import AboutSection from "@/components/home/AboutSection";
import Banner from "@/components/home/Banner";
import BringAuthentic from "@/components/home/BringAuthentic";
import InsightsSection from "@/components/home/InsightsSection";
import ProfessionalHighlights from "@/components/home/ProfessonalHightlights";
import TestimonialsSection from "@/components/home/TestmonialsSection";
import SpinnerCustom from "@/components/FullPageSpinner";
import { useAnalyticsCreateMutation } from "@/redux/features/analytics/analytics.api";

const Home = () => {
  const [analyticsCreate] = useAnalyticsCreateMutation();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // 🔑 Check if analytics API already called
    const hasVisited = localStorage.getItem("analytics_home_visited");

    if (!hasVisited) {
      analyticsCreate({
        page: "home",
        timestamp: new Date().toISOString(),
      })
        .unwrap()
        .then(() => {
          // ✅ Mark as visited
          localStorage.setItem("analytics_home_visited", "true");
        })
        .catch((error) => {
          console.error("Analytics create failed:", error);
        })
        .finally(() => {
          setIsLoading(false);
        });
    } else {
      // Already visited → hide spinner
      setIsLoading(false);
    }
  }, [analyticsCreate]);

  return (
    <div className="min-h-screen relative">
      {/* Full page loading spinner */}
      {isLoading && (
        <div className="fixed inset-0 bg-white flex justify-center items-center z-50">
          <SpinnerCustom />
        </div>
      )}

      <Banner />
      <AboutSection />
      <ProfessionalHighlights onLoadingChange={setIsLoading} />
      <InsightsSection />
      <TestimonialsSection />
      <BringAuthentic />
    </div>
  );
};

export default Home;







// import { useState } from "react";

// import AboutSection from "@/components/home/AboutSection";
// import Banner from "@/components/home/Banner";
// import BringAuthentic from "@/components/home/BringAuthentic";
// import InsightsSection from "@/components/home/InsightsSection";
// import ProfessionalHighlights from "@/components/home/ProfessonalHightlights";
// import TestimonialsSection from "@/components/home/TestmonialsSection";
// import SpinnerCustom from "@/components/FullPageSpinner";
// import { useAnalyticsCreateMutation } from "@/redux/features/analytics/analytics.api";


// const Home = () => {
//   const [createAnalystics] = useAnalyticsCreateMutation();
//   const [isLoading, setIsLoading] = useState(true);

//   return (
//     <div className="min-h-screen relative">
//       {/* Full page loading spinner */}
//       {isLoading && (
//         <div className="fixed inset-0 bg-white flex justify-center items-center z-50">
//           <SpinnerCustom />
//         </div>
//       )}

//       <Banner />
//       <AboutSection />

//       <ProfessionalHighlights onLoadingChange={setIsLoading} />

//       <InsightsSection />
//       <TestimonialsSection />
//       <BringAuthentic />
//     </div>
//   );
// };

// export default Home;
