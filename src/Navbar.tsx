   import { Link } from 'react-router';
   const Navbar = () => {
    return (
   <nav aria-label="Global" className="items-center justify-between p-6 lg:px-8">
                    <div className="flex lg:flex-1">
                        <a href="#" className="-m-1.5 p-1.5">
                            <span className="sr-only">Amigo Driving</span>
                        </a>
                    </div>
                    <div className="flex lg:hidden">
                        <button type="button" className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-gray-700">
                            <span className="sr-only">Open main menu</span>
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" data-slot="icon" aria-hidden="true" className="size-6">
                                <path d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" stroke-linecap="round" stroke-linejoin="round" />
                            </svg>
                        </button>
                    </div>
                    <div className="hidden lg:flex lg:gap-x-12 h-16 mb-6 mx-auto border-b border-gray-200 hover:bg-gray-100 lg:w-[800px] justify-center items-center ">
                        <Link to="/" className="text-sm/6 font-semibold text-gray-900 hover:underline">
                            Home
                        </Link>
                        <Link to="/prices" className="text-sm/6 font-semibold text-gray-900 hover:underline">
                            Prices
                        </Link>
                        <Link to="/lesson-areas" className="text-sm/6 font-semibold text-gray-900 hover:underline">
                            Lesson Areas
                        </Link>
                        <Link to="/bookings" className="text-sm/6 font-semibold text-gray-900 hover:underline">
                            Bookings
                        </Link>
                        <Link to="/about" className="text-sm/6 font-semibold text-gray-900 hover:underline">
                            About
                        </Link>
                        <Link to="/terms" className="text-sm/6 font-semibold text-gray-900 hover:underline">
                            Terms
                        </Link>
                        <Link to="/testimonials" className="text-sm/6 font-semibold text-gray-900 hover:underline">
                            Testimonials
                        </Link>
                    </div>
                </nav>
    )

}

export default Navbar;