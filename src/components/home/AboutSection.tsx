import CommonWrapper from "@/common/CommonWrapper";
import { Award, Film } from "lucide-react";
import { Button } from "../ui/button";

const AboutSection = () => {
  return (
    <section className="bg-[#F9FAFB] py-12 md:py-20">
      <CommonWrapper>
        <div className="mx-auto flex flex-col md:flex-row items-start gap-10 md:gap-12">
          {/* Left Side - About Info */}
          <div className="flex-1 md:w-1/2 w-full">
            <h2 className="text-lg sm:text-xl md:text-2xl font-semibold text-gray-900 mb-3 leading-tight">
              Meet Robyn Bartholomew
            </h2>
            <p className="text-pcolor-gray text-sm sm:text-base mb-3 leading-relaxed">
              A retired law enforcement professional with over 30 years of experience in
              investigations, including robbery, burglary, narcotics, and homicide.
            </p>
            <p className="text-pcolor-gray text-sm sm:text-base mb-8 leading-relaxed">
              Robyn brings deep knowledge of police procedures and criminal justice to help
              writers, producers, and filmmakers create compelling, realistic law enforcement
              stories.
            </p>

            {/* Experience Icons */}
            <div className="flex flex-col sm:flex-row flex-wrap items-start gap-6 sm:gap-10 mb-8">
              <div className="flex items-start gap-3">
                <Award size={22} className="text-blue-600 mt-[2px]" />
                <div>
                  <p className="text-[16px] sm:text-[17px] font-medium text-black leading-tight">
                    30+ Years
                  </p>
                  <span className="text-pcolor-gray text-xs sm:text-sm">Experience</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Film size={22} className="text-blue-600 mt-[2px]" />
                <div>
                  <p className="text-[16px] sm:text-[17px] font-medium text-black leading-tight">
                    100+ Films
                  </p>
                  <span className="text-pcolor-gray text-xs sm:text-sm">Consulted Projects</span>
                </div>
              </div>
            </div>

            <Button className="bg-blue-600 hover:bg-blue-700 text-white px-5 sm:px-6 py-3 rounded-lg font-medium transition flex items-center gap-2 text-sm sm:text-base cursor-pointer">
              Learn More
            </Button>
          </div>

          {/* Right Side - Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 flex-1 md:w-1/2 w-full">
            {/* Column 1 */}
            <div className="space-y-4 sm:space-y-6">
              <div className="bg-[var(--Blue-Grey-200,#F4F6F8)] p-5 sm:p-6 rounded-xl hover:shadow-lg shadow-sm transition-all duration-300">
                <h3 className="text-sm md:text-[16px] text-black font-medium mb-2">
                  Investigations
                </h3>
                <p className="text-xs sm:text-sm text-gray-600">
                  Robbery, Burglary, Narcotics, Homicide
                </p>
              </div>

              <div className="bg-[var(--foundation-blue-light-hover,#DCE6FE)] p-5 sm:p-6 rounded-xl hover:shadow-lg shadow-sm transition-all duration-300">
                <h3 className="text-sm md:text-[16px] text-black font-medium mb-2">Specialties</h3>
                <p className="text-xs sm:text-sm text-gray-600">
                  Bloodstain Pattern Analysis, Drug Recognition Expert
                </p>
              </div>
            </div>

            {/* Column 2 */}
            <div className="space-y-4 sm:space-y-6 mt-0 sm:mt-6 md:mt-12">
              <div className="bg-[var(--foundation-blue-light-hover,#DCE6FE)] p-5 sm:p-6 rounded-xl hover:shadow-lg shadow-sm transition-all duration-300">
                <h3 className="text-sm md:text-[16px] text-black font-medium mb-2">Expertise</h3>
                <p className="text-xs sm:text-sm text-gray-600">
                  Interview & Interrogation, Statement Analysis
                </p>
              </div>

              <div className="bg-[var(--Blue-Grey-200,#F4F6F8)] p-5 sm:p-6 rounded-xl hover:shadow-lg shadow-sm transition-all duration-300">
                <h3 className="text-sm md:text-[16px] text-black font-medium mb-2">Service</h3>
                <p className="text-xs sm:text-sm text-gray-600">
                  Polk County Sheriff's Office, Des Moines, IA
                </p>
              </div>
            </div>
          </div>
        </div>
      </CommonWrapper>
    </section>
  );
};

export default AboutSection;
