import BaseHeading from '@/common/BaseHeading';
import CommonWrapper from '@/common/CommonWrapper';
import { Shield, Target, Users, BookOpen } from 'lucide-react';

type ExpertiseCategory = {
    icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
    title: string;
    items: string[];
};

const AreasOfExpertise = () => {
    const expertiseData: ExpertiseCategory[] = [
        {
            icon: Shield,
            title: "Major Crimes",
            items: [
                "Homicide Investigations",
                "Robbery & Burglary",
                "Accidental Death",
                "Arson-Related Deaths",
                "Suicide Cases"
            ]
        },
        {
            icon: Target,
            title: "Technical Specialties",
            items: [
                "Bloodstain Pattern Analysis",
                "Drug Recognition Expert",
                "Interview & Interrogation",
                "Statement Analysis"
            ]
        },
        {
            icon: Users,
            title: "Specialized Units",
            items: [
                "Undercover Narcotics",
                "Drug Enforcement",
                "Crimes Against Children",
                "Exploited Children Cases"
            ]
        },
        {
            icon: BookOpen,
            title: "Media Consulting",
            items: [
                "Script Review",
                "Procedural Accuracy",
                "On-Set Consulting",
                "Technical Advising"
            ]
        }
    ];

    return (
        <div className="w-full bg-white py-12 md:py-20">
            <CommonWrapper>
                <div className="max-w-full mx-auto">
                    <div className="mb-12 text-center">
                        <BaseHeading title='Areas of Expertise' />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {expertiseData.map((category, index) => {
                            const IconComponent = category.icon;
                            return (
                                <div
                                    key={index}
                                    className="border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-shadow duration-300 flex flex-col items-center md:items-start"
                                >
                                    <div className=" mb-4">
                                        <div className="w-16 h-16 bg-blue-50 rounded-[10px] flex items-center justify-center">
                                            <IconComponent className="w-8 h-8 text-blue-500" />
                                        </div>
                                    </div>

                                    <h3 className="text-lg font-semibold text-gray-900 mb-4 text-center md:text-left">
                                        {category.title}
                                    </h3>

                                    <ul className="space-y-2 list-disc list-inside text-left">
                                        {category.items.map((item, itemIndex) => (
                                            <li
                                                key={itemIndex}
                                                className="text-sm text-gray-600 leading-relaxed"
                                            >
                                                {item}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </CommonWrapper>
        </div>
    );
};

export default AreasOfExpertise;