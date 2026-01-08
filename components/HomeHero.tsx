import Link from 'next/link';


export default function HomeHero() {
    return (
        <section className="w-full pb-0 -mb-12">
            <div className="container-custom mx-auto px-4 md:px-0">
                <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100 border border-gray-100 shadow-sm p-8 md:p-16 flex flex-col md:flex-row items-center justify-between gap-8 md:gap-12">

                    {/* Text Content */}
                    <div className="flex-1 text-center md:text-left space-y-6 max-w-2xl">
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 tracking-tight leading-tight">
                            Shop Smart. <br className="hidden md:block" />
                            <span className="text-green-600">Live Better.</span>
                        </h1>

                        <p className="text-lg md:text-xl text-gray-600 max-w-lg mx-auto md:mx-0 leading-relaxed">
                            Discover top-quality products, trusted brands, and smooth checkout experience.
                        </p>

                        <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4 pt-2">
                            <Link
                                href="/products"
                                className="w-full sm:w-auto px-8 py-3.5 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-full transition-all shadow-md hover:shadow-lg text-center flex items-center justify-center gap-2"
                            >
                                Shop Now
                            </Link>
                            <Link
                                href="/categories"
                                className="w-full sm:w-auto px-8 py-3.5 bg-white border border-gray-200 hover:bg-gray-50 text-gray-800 font-semibold rounded-full transition-all shadow-sm hover:shadow text-center"
                            >
                                View Categories
                            </Link>
                        </div>
                    </div>

                    {/* Optional Visual */}
                    <div className="hidden md:flex justify-center flex-1 relative">
                        <div className="relative w-64 h-64 lg:w-80 lg:h-80 bg-green-100 rounded-full blur-3xl opacity-30 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"></div>
                        <div className="relative z-10 w-full max-w-xs bg-white/60 backdrop-blur-sm border border-white/50 p-6 rounded-2xl shadow-xl transform rotate-2 hover:rotate-0 transition-transform duration-500">
                            <div className="flex items-center gap-4 mb-4">
                                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-green-600 font-bold text-xl">
                                    %
                                </div>
                                <div>
                                    <div className="font-bold text-gray-900">Weekly Deals</div>
                                    <div className="text-xs text-gray-500">Up to 50% Off</div>
                                </div>
                            </div>
                            <div className="space-y-3">
                                <div className="h-2 bg-gray-200 rounded-full w-3/4"></div>
                                <div className="h-2 bg-gray-200 rounded-full w-full"></div>
                                <div className="h-2 bg-gray-200 rounded-full w-5/6"></div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
