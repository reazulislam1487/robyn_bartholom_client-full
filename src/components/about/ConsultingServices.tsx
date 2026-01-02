import CommonWrapper from "@/common/CommonWrapper";

type Service = {
    title: string;
    description: string;
};

const ConsultingServices = () => {
    const services: Service[] = [
        {
            title: "Script Review & Development",
            description: "Comprehensive analysis of scripts to ensure procedural accuracy, realistic dialogue, and authentic character behavior."
        },
        {
            title: "On-Set Technical Advising",
            description: "Real-time guidance during filming to ensure authenticity in police procedures, evidence handling, and investigative techniques."
        },
        {
            title: "Character Development",
            description: "Insight into the psychology, motivations, and realistic behaviors of law enforcement professionals at all levels."
        },
        {
            title: "Production Accuracy Check",
            description: "Pre-production consultation to identify potential inaccuracies and develop solutions that maintain both realism and dramatic impact."
        }
    ];

    return (
        <div className="w-full bg-bgBlue py-12 md:py-20">
            <CommonWrapper>
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-12 text-white">
                        <h2 className="text-xl md:text-[32px] mb-3 font-semibold">
                            Consulting Services
                        </h2>
                        <p className="text-sm md:text-[16px]">
                            Professional expertise for authentic law enforcement storytelling
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {services.map((service, index) => (
                            <div
                                key={index}
                                className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20 hover:bg-white/20 transition-all duration-300"
                            >
                                <h3 className="text-xl font-medium text-white mb-3">
                                    {service.title}
                                </h3>
                                <p className="text-blue-200 text-base leading-relaxed">
                                    {service.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </CommonWrapper>
        </div>
    );
};

export default ConsultingServices;