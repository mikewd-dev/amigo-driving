import Navbar from "./Navbar";

const Prices = () => {
    return (
        <main className="bg-white">
            <header className="absolute inset-x-0 top-0 z-50">
               <Navbar />
                <div className="flex items-center justify-between">
                    <a href="#" className="-m-1.5 p-1.5">
                        <span className="sr-only">Your Company</span>
                    </a>
                    <button type="button" className="-m-2.5 rounded-md p-2.5 text-gray-700">
                        <span className="sr-only">Close menu</span>
                        {/* <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" data-slot="icon" aria-hidden="true" className="size-6">
                            <path d="M6 18 18 6M6 6l12 12" stroke-linecap="round" stroke-linejoin="round" />
                        </svg> */}
                    </button>
                </div>
                <div className="mt-6 flow-root">
                    <div className="-my-6 divide-y divide-gray-500/10">
                    </div>
                </div>

            </header>
            <section className="mx-auto max-w-7xl py-2 px-6 sm:py-12 lg:px-8">
                <div className="sm:flex flex-col">
                    <div className="text-center mt-6">
                    <h1 className="mt-1 text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
                        Affordable Driving Lessons
                    </h1>
                    <p className="mt-3 text-md font-bold tracking-tight sm:text-5xl lg:text-2xl text-gray-500">
                        We aim to provide high-quality driving lessons at competitive prices. Our pricing structure is designed to be transparent and affordable, ensuring that you get the best value for your money.
                    </p>
                    <div className="pt-3 text-md font-bold tracking-tight sm:text-5xl lg:text-2xl text-gray-500">
                        Please see our pricing below:
                    </div>
                    </div>
                </div>
            </section>
            <section className="mx-auto max-w-7xl py-2 px-6 sm:py-12 lg:px-8">
                <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-2 p-6 rounded-lg">
                    <div className="border border-gray-200 rounded-lg p-6 text-center">
                        <h3 className="text-3xl font-semibold text-gray-900 border-b border-gray-200 pb-2">Automatic</h3>
                        <div className='flex justify-center gap-x-4 h-16 space-x-4 hover:bg-gray-200'>
                            <p className="mt-4 text-xl font-bold text-gray-900">1 hour</p>
                            <p className="mt-4 text-xl font-bold text-gray-900">£45/hour</p>
                        </div>
                        <div className='flex justify-center gap-x-4 h-16 space-x-4 hover:bg-gray-200'>
                            <p className="mt-4 text-xl font-bold text-gray-900">1.5 hours</p>
                            <p className="mt-4 text-xl font-bold text-gray-900">£74/hour</p>
                        </div>
                        <div className='flex justify-center gap-x-4 h-16 space-x-4 hover:bg-gray-200'>
                            <p className="mt-4 text-xl font-bold text-gray-900">2 hours</p>
                            <p className="mt-4 text-xl font-bold text-gray-900">£85/hour</p>
                        </div>
                    </div>
                    <div className="border border-gray-200 rounded-lg p-6 text-center">
                        <h3 className="text-3xl font-semibold text-gray-900 border-b border-gray-200 pb-2">Manual</h3>
                        <div className='flex justify-center gap-x-4 h-16 space-x-4 hover:bg-gray-200'>
                            <p className="mt-4 text-xl font-bold text-gray-900">1 hour</p>
                            <p className="mt-4 text-xl font-bold text-gray-900">£45/hour</p>
                        </div>
                        <div className='flex justify-center gap-x-4 h-16 space-x-4 hover:bg-gray-300'>
                            <p className="mt-4 text-xl font-bold text-gray-900">1.5 hours</p>
                            <p className="mt-4 text-xl font-bold text-gray-900">£68/hour</p>
                        </div>
                        <div className='flex justify-center gap-x-4 h-16 space-x-4 hover:bg-gray-200'>
                            <p className="mt-4 text-xl font-bold text-gray-900">2 hours</p>
                            <p className="mt-4 text-xl font-bold text-gray-900">£78/hour</p>
                        </div>
                    </div>
                </div>
                <p className="mt-10 text-center text-sm text-gray-500">
                    * Prices are subject to change. Please contact us for the most up-to-date pricing information.
                </p>
        </section>
        </main >
    )
}

export default Prices;