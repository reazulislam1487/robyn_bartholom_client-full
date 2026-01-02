import BaseHeading from "@/common/BaseHeading";

type Milestone = {
    year: number;
    description: string;
};

const milestones: Milestone[] = [
    { year: 1992, description: "Joined Polk County Sheriff's Office" },
    { year: 2011, description: "Promoted to Criminal Investigations Division" },
    { year: 2015, description: "Specialized in Exploited Children Cases" },
    { year: 2020, description: "Began Media Consulting Work" },
];

const CareerMilestone = () => {
    return (
        <div className="bg-bgGrayBlue py-12 md:py-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="max-w-3xl mx-auto">
                    <div className="text-center mb-12">
                        <BaseHeading title="Career Milestones"/>
                    </div>
                    
                    <div className="space-y-10">
                        {milestones.map((milestone) => (
                            <div key={milestone.year} className="flex items-center gap-x-4 md:gap-x-6">
                                <span className="bg-blue-600 text-white font-semibold text-sm px-4 py-1.5 rounded-lg">
                                    {milestone.year}
                                </span>
                                <div className="flex-1 border-l-4 border-t border-r border-b border-blue-500 bg-white rounded-xl p-5">
                                    <p className="text-base text-gray-800">{milestone.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CareerMilestone;