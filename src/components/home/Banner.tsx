import CommonWrapper from "@/common/CommonWrapper"
import img from "@/assets/images/bannerHero.png";
import { CheckCircle } from "lucide-react";
import { Link } from "react-router-dom";

const Banner = () => {
    return (
        <div className="relative text-white" style={{
            background: `
      linear-gradient(
        45deg,
        rgba(0, 0, 0, 0) 25%,
        rgba(255, 255, 255, 0.05) 25%,
        rgba(255, 255, 255, 0.05) 50%,
        rgba(0, 0, 0, 0) 50%,
        rgba(0, 0, 0, 0) 75%,
        rgba(255, 255, 255, 0.05) 75%,
        rgba(255, 255, 255, 0.05) 100%
      ),
      linear-gradient(to bottom right, #0f172a, #1e3a8a)
    `,
            backgroundBlendMode: "overlay",
            color: "white",
        }}>
            <CommonWrapper>
                <div className="mx-auto">
                    <div className="flex flex-col md:flex-row items-center gap-8 md:gap-16 py-16 md:py-0 md:pt-10">
                        <div className="text-center md:text-left">
                            <div className="inline-block bg-bgBlue px-4 py-1 rounded-lg text-xs md:text-sm mb-4">
                                <span>30+ Years of Law Enforcement Experience</span>
                            </div>
                            <h1 className="text-lg md:text-xl text-blue-100 mb-4 md:mb-8">
                                Authenticity in Every Detail
                            </h1>
                            <p className="text-base md:text-lg text-blue-100 mb-6 md:mb-8">
                                Bringing Real Law Enforcement Experience to Screen
                            </p>
                            <p className="text-base md:text-lg text-blue-100 mb-6 md:mb-8 max-w-2xl">
                                Over 30 years of real-world investigative expertise to ensure accuracy in your police and crime productions.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center md:justify-start">
                                <Link to="/contact" className="bg-bgBlue text-sm md:text-base hover:bg-blue-700 px-6 py-2 md:py-3 rounded-lg font-medium transition cursor-pointer">
                                    Build a Connection
                                </Link>
                                <Link to="/portfolio" className="border text-sm md:text-base border-blue-600 hover:bg-white/10 px-6 py-2 md:py-3 rounded-lg font-medium transition cursor-pointer">
                                    View Portfolio
                                </Link>
                            </div>
                        </div>
                        <div className="relative hidden lg:block">
                            <img
                                src={img}
                                className="object-cover w-3/4 h-3/4 md:w-full md:h-full max-w-xs md:max-w-none mx-auto"
                                alt="Law Enforcement Professional"
                            />
                            <div className="absolute bottom-20 -right-32 bg-bgBlue px-6 py-4 rounded-lg shadow-lg hidden md:block">
                                <p className="text-sm font-medium flex items-center gap-2"><CheckCircle size={16} /> Years in Web Designing</p>
                                <span className="text-xs">NBC • Oxygen • ID Discovery</span>
                            </div>
                        </div>
                    </div>
                </div>
            </CommonWrapper>
        </div>
    )
}

export default Banner;