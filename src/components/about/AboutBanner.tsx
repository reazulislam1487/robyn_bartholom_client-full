import CommonWrapper from "@/common/CommonWrapper";
import img from "@/assets/images/aboutBanne.png";
import { Download } from "lucide-react";

const AboutBanner = () => {
  return (
    <div className="relative bg-[var(--Blue-Grey-200,#F4F6F8)]">
      <CommonWrapper>
        <div className="mx-auto">
          <div className="flex flex-col md:flex-row items-center gap-8 md:gap-16 py-16 md:py-0 md:pt-10">
            <div className="text-center md:text-left">
              <div className="inline-block bg-bgBlue px-4 text-white py-1 rounded-[8px] text-xs md:text-sm mb-4">
                <span>Law Enforcement Professional</span>
              </div>
              <h1 className="text-lg md:text-xl text-black mb-4 md:mb-8">
                About Robyn Bartholomew
              </h1>
              <p className="text-sm md:text-[16px] text-pcolor-gray mb-6 md:mb-8 max-w-2xl">
                Over 30 years of real-world investigative expertise to ensure accuracy in your police and crime productions.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center md:justify-start">
                <button className="bg-bgBlue text-white flex items-center gap-2 text-sm md:text-base hover:bg-blue-700 px-6 py-2 md:py-3 rounded-lg font-medium transition cursor-pointer">
                  <Download/> Download Bio (PDF)
                </button>
              </div>
            </div>
            <div className="relative hidden md:block">
              <img
                src={img}
                className="object-cover w-3/4 h-3/4 md:w-full md:h-full max-w-xs md:max-w-none mx-auto"
                alt="Law Enforcement Professional"
              />
            </div>
          </div>
        </div>
      </CommonWrapper>
    </div>
  )
}

export default AboutBanner;