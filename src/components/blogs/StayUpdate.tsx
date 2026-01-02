
const StayUpdate = () => {
    return (
        <section className="bg-[#5583E6] text-white py-10 sm:py-14 md:py-20 px-4">
            <div className="max-w-3xl mx-auto text-center">
                {/* Heading */}
                <h2 className="font-inter font-semibold text-2xl sm:text-3xl md:text-[32px] text-white">
                    Stay Updated
                </h2>

                {/* Description */}
                <p className="mt-3 sm:mt-4 text-sm sm:text-base md:text-[16px] text-blue-100 leading-relaxed">
                    Subscribe to receive the latest insights on law enforcement consulting
                    and authentic crime storytelling
                </p>

                {/* Form */}
                <form
                    className="mt-6 sm:mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4"
                    onSubmit={(e) => e.preventDefault()}
                    aria-label="Subscribe to newsletter"
                >
                    <label htmlFor="subscribe-email" className="sr-only">
                        Email address
                    </label>

                    <input
                        id="subscribe-email"
                        type="email"
                        placeholder="Enter your email"
                        required
                        className="h-11 sm:h-12 w-full sm:w-[380px] md:w-[420px] px-4 rounded-lg border border-blue-100 bg-transparent placeholder-blue-100 text-white focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-[#5583E6] transition"
                    />

                    <button
                        type="submit"
                        className="h-11 sm:h-12 w-full sm:w-auto px-6 rounded-lg bg-white text-blue-600 font-semibold shadow-sm hover:bg-white/95 hover:scale-[1.02] transition-transform duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-white cursor-pointer"
                    >
                        Subscribe
                    </button>
                </form>

                {/* Small note */}
                <p className="mt-4 text-xs sm:text-sm text-white/80">
                    No spam. Unsubscribe anytime.
                </p>
            </div>
        </section>
    );
};

export default StayUpdate;
