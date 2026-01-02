const BringAuthentic = () => {
    return (
        <section className="py-16 px-4 bg-[#5583E6] text-white">
            <div className="max-w-4xl mx-auto text-center">
                <h2 className="text-xl md:text-2xl font-semibold mb-4">
                    Bring Authentic Police Insight to Your Production
                </h2>
                <p className="text-[#DBEAFE] text-base mb-8 max-w-2xl mx-auto">
                    Collaborate with a professional who knows real investigations from the inside out.
                </p>
                <div className="flex flex-col md:flex-row items-center justify-center gap-4">
                    <button
                        type="button"
                        className="bg-white text-blue-600 border border-transparent hover:bg-gray-100 px-8 py-3 rounded-lg font-medium transition-colors duration-200 cursor-pointer"
                    >
                        Book a Consultation
                    </button>
                    <button
                        type="button"
                        className="border border-[#DFE3E8] text-white hover:bg-blue-700 hover:text-white px-8 py-3 rounded-lg font-medium transition-colors duration-200 cursor-pointer"
                    >
                        Contact Robyn
                    </button>
                </div>
            </div>
        </section>
    );
};

export default BringAuthentic;
