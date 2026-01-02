import { Button } from "../ui/button";
import feature from "../../assets/images/feature.png";
import { Calendar, Clock } from "lucide-react";
import CommonWrapper from "@/common/CommonWrapper";

const FeatureArticle = () => {
    return (
        <div className="bg-white">
            <CommonWrapper>
                <div className="py-12 md:py-20">
                    <div className="text-center mb-6">
                        <Button className="bg-blue-600 text-white font-semibold py-2 px-4 rounded-lg text-sm">
                            Featured Article
                        </Button>
                    </div>

                    <div className="bg-white rounded-xl shadow border border-gray-200 overflow-hidden relative">
                        <div className="flex flex-col md:flex-row">
                            {/* Image */}
                            <div className="md:w-1/2">
                                <img
                                    className="w-full h-64 sm:h-80 md:h-auto object-cover"
                                    src={feature}
                                    alt="Crime scene tape on a tree"
                                />
                            </div>

                            {/* Text Content */}
                            <div className="md:w-1/2 p-6 md:p-8 flex flex-col justify-center items-center md:items-start text-center md:text-left">
                                <div className="tracking-wide text-xs border border-gray-100 px-2 py-0.5 rounded-lg text-gray-800 font-semibold">
                                    Consulting Insights
                                </div>
                                <h2 className="text-lg font-medium text-gray-900 mt-2">
                                    Translating Real Police Work to On-Screen Authenticity
                                </h2>
                                <p className="mt-4 text-sm max-w-xl text-gray-600">
                                    How authentic law enforcement consulting elevates crime dramas and
                                    documentaries. Understanding the balance between dramatic
                                    storytelling and procedural accuracy.
                                </p>

                                {/* Date & Read Time */}
                                <div className="flex flex-col sm:flex-row items-center text-gray-500 text-sm mt-4 sm:mt-6 gap-2 sm:gap-4">
                                    <div className="flex items-center">
                                        <Calendar className="h-4 w-4 mr-1" />
                                        <span>October 10, 2025</span>
                                    </div>
                                    <div className="flex items-center">
                                        <Clock className="h-4 w-4 mr-1" />
                                        <span>5 min read</span>
                                    </div>
                                </div>

                                {/* Buttons */}
                                <div className="mt-6 flex flex-col sm:flex-row gap-3 w-full sm:w-auto justify-center md:justify-start">
                                    <Button className="bg-blue-600 text-white font-semibold py-2 px-4 rounded-lg text-sm w-full sm:w-auto cursor-pointer">
                                        Read Full Article →
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </CommonWrapper>
        </div>
    );
};

export default FeatureArticle;
