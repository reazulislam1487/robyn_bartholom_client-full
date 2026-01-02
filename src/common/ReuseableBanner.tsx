import CommonWrapper from "@/common/CommonWrapper";

type ReuseableBannerProps = {
    title?: string;
    description?: string;
}

const ReuseableBanner = ({ title, description }: ReuseableBannerProps) => {
    return (
        <div className="h-[300px] md:h-[350px]" style={{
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
                <div className="mx-auto max-w-xl">
                    <h2 className="text-white font-inter text-2xl md:text-[32px] not-italic font-bold mb-4">{title}</h2>
                    <p className="text-[#DBEAFE] font-inter text-sm md:text-base not-italic font-normal">{description}</p>
                </div>
            </CommonWrapper>
        </div>
    )
}

export default ReuseableBanner;