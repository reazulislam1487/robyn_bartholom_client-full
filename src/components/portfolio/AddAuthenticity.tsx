const AddAuthenticity = () => {
    return (
        <section className="py-12 md:py-20 px-4 bg-bgGrayBlue text-white">
            <div className="max-w-4xl mx-auto text-center">
                <h2 className="text-black font-inter text-2xl sm:text-3xl md:text-4xl font-semibold mb-4">
                    Bring Authentic Police Insight to Your Production
                </h2>
                <p className="text-[#45556C] font-inter text-base sm:text-lg md:text-[18px] mb-6">
                    Collaborate with a professional who knows real investigations from the inside out.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-6 md:mt-12">
                    <button
                        type="button"
                        className="bg-blue-600 text-white border border-transparent hover:bg-blue-700 px-6 sm:px-8 py-2 sm:py-3 rounded-lg font-medium transition-colors duration-200 cursor-pointer w-full sm:w-auto"
                    >
                        Book a Consultation
                    </button>
                    <button
                        type="button"
                        className="border border-[#DFE3E8] text-black bg-white hover:bg-blue-700 hover:text-white px-6 sm:px-8 py-2 sm:py-3 rounded-lg font-medium transition-colors duration-200 cursor-pointer w-full sm:w-auto"
                    >
                        Contact Robyn
                    </button>
                </div>
            </div>
        </section>
    )
}

export default AddAuthenticity;
