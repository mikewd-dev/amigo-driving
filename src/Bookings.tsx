import Navbar from "./Navbar";
const Bookings = () => {
    return (
        <main className="bg-white h-screen">
            <header className="absolute inset-x-0 top-0 z-50">
                <Navbar />
                <div className="flex items-center justify-between">
                    <a href="#" className="-m-1.5 p-1.5">
                        <span className="sr-only">Your Company</span>
                    </a>
                </div>
                <div className="mt-6 flow-root">
                    <div className="-my-6 divide-y divide-gray-500/10">
                    </div>
                </div>

            </header>
            <section className="mx-auto py-16 px-6 sm:py-24 lg:px-8 lg:text-center">
                <article className="space-y-10 w-full max-w-3xl mx-auto text-left">
                    <p className="block text-3xl font-bold tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
                        Book your driving lessons today!
                    </p>
                    <div className="mt-6 text-lg leading-8 text-gray-600">
                        <p className="mx-auto text-xl text-gray-500">
                            We offer flexible scheduling and competitive pricing for all of our driving lessons. Book your first lesson today and start your journey towards becoming a confident and safe driver!
                        </p>
                        <div className="flex flex-col justify-center w-full mt-6 gap-x-4 gap-y-4 sm:flex-row">
                            <form className="space-y-4 w-[800px] h-full" action="book-lesson" method="post">
                                <div>
                                    <label htmlFor="name" className="block text-sm font-medium text-gray-700">
                                        Name
                                    </label>
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        required
                                        className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                                    />
                                </div>
                                <div>
                                    <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                                        Email
                                    </label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        required
                                        className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                                    />
                                </div>
                                <div>
                                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700">
                                        Phone
                                    </label>
                                    <input
                                        type="tel"
                                        id="phone"
                                        name="phone"
                                        required
                                        className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                                    />
                                </div>
                                <div>
                                    <label htmlFor="date" className="block text-sm font-medium text-gray-700">
                                        Preferred Date
                                    </label>
                                    <input
                                        type="date"
                                        id="date"
                                        name="date"
                                        required
                                        className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring(1) ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring(2) focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                                    />
                                </div>
                                <div className="flex justify-end">
                                    <button
                                        type="submit"
                                        className="inline-flex bg-green-600 hover:bg-green-700 text-white px-4 py-2 text-base font-medium shadow-sm transition-colors duration-200 ease-in-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-green-600 disabled:pointer-events-none disabled:opacity-50"
                                    >
                                        Book Lesson
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </article>
            </section>
        </main>
    )
}

export default Bookings;