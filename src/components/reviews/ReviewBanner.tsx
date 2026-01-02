import CommonWrapper from "@/common/CommonWrapper"

const ReviewBanner = () => {
    return (
        <div className="h-auto md:h-[400px] py-8 md:py-0" style={{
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
            <CommonWrapper className="h-full flex flex-col justify-center items-center text-center">
                <div className="mx-auto max-w-xl px-4">
                    <h2 className="text-white font-inter text-2xl md:text-[32px] not-italic font-bold mb-4">Clients Reviews</h2>
                    <p className="text-[#DBEAFE] font-inter text-sm md:text-base not-italic font-normal leading-relaxed">
                        Trusted by industry professionals for authentic law enforcement consulting
                    </p>
                </div>

                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 mt-8 md:mt-10 w-full max-w-6xl px-4">
                    <div className="bg-white/10 border border-white/20 rounded-lg p-4 md:p-6 text-center backdrop-blur-sm">
                        <div className="text-lg md:text-xl font-medium text-blue-100 mb-1">24</div>
                        <p className="text-white text-xs md:text-sm opacity-80 leading-tight">Total Reviews</p>
                    </div>
                    <div className="bg-white/10 border border-white/20 rounded-lg p-4 md:p-6 text-center backdrop-blur-sm">
                        <div className="text-lg md:text-xl font-medium text-blue-100 mb-1">5.0</div>
                        <p className="text-white text-xs md:text-sm opacity-80 leading-tight">Average Rating</p>
                    </div>
                    <div className="bg-white/10 border border-white/20 rounded-lg p-4 md:p-6 text-center backdrop-blur-sm">
                        <div className="text-lg md:text-xl font-medium text-blue-100 mb-1">15+</div>
                        <p className="text-white text-xs md:text-sm opacity-80 leading-tight">Productions Consulted</p>
                    </div>
                    <div className="bg-white/10 border border-white/20 rounded-lg p-4 md:p-6 text-center backdrop-blur-sm">
                        <div className="text-lg md:text-xl font-medium text-blue-100 mb-1">100%</div>
                        <p className="text-white text-xs md:text-sm opacity-80 leading-tight">Recommendation Rate</p>
                    </div>
                </div>
            </CommonWrapper>
        </div>
    )
}

export default ReviewBanner;