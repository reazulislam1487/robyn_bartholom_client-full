import nbc from "@/assets/icon/nrb.svg";
import oxygen from "@/assets/icon/oxygen.svg";
import id from "@/assets/icon/id.svg";
import consult from "@/assets/icon/consult.svg";
import CommonWrapper from "@/common/CommonWrapper";

type Network = {
    name: string;
    logo: string;
    alt: string;
    isLogoOnly?: boolean;
};  

const NetworkCollaborations = () => {
    const networks: Network[] = [
        { name: "NBC", logo: nbc, alt: "NBC Logo" },
        { name: "Oxygen Channel", logo: oxygen, alt: "Oxygen Channel Logo" },
        { name: "ID Discovery", logo: id, alt: "ID Discovery Logo" },
        { name: "Consulting Cops For Writers", logo: consult, alt: "Consulting Cops For Writers Logo", isLogoOnly: true },
    ];

    return (
        <div className="w-full bg-bgGrayBlue py-12 md:py-20">
            <CommonWrapper>
                <div className="mx-auto">
                    <h2 className="text-xl md:text-[32px] mb-12 text-center font-semibold ">
                        Network Collaborations
                    </h2>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {networks.map((network, index) => (
                            <div
                                key={index}
                                className="bg-white rounded-2xl border border-gray-200/80 p-6 flex items-center justify-center gap-x-4 hover:shadow-lg transition-shadow duration-300"
                            >
                                <img
                                    src={network.logo}
                                    alt={network.alt}
                                    className={network.isLogoOnly ? "h-16 w-auto" : "h-14 w-auto flex-shrink-0"}
                                />
                                {!network.isLogoOnly && (
                                    <span className="font-medium text-gray-700">{network.name}</span>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </CommonWrapper>
        </div>
    );
};

export default NetworkCollaborations;