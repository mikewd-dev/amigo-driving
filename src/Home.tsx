import banner from "./assets/images/driving-school-banner.jpg";
import { Link } from "react-router-dom";
import Navbar from "./Navbar";

const Home = () => {
    return (
        <main className="bg-white">
            <header className="absolute inset-x-0 top-0 z-50">

                <Navbar />

                <div className="mt-6 flow-root">
                    <div className="-my-6 divide-y divide-gray-500/10">
                    </div>
                </div>

            </header>

            <section className="relative isolate px-6 pt-14 lg:px-8">
                <div aria-hidden="true" className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80">
                    <div style={{ "clipPath": "polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)" }} className="relative left-[calc(50%-11rem)] aspect-1155/678 w-144.5 -translate-x-1/2 rotate-30 bg-linear-to-tr from-[#ff80b5] to-[#9089fc] opacity-30 sm:left-[calc(50%-30rem)] sm:w-288.75"></div>
                </div>
                <article className="mx-auto max-w-3.5xl py-28 sm:py-48 lg:py-28">
                    <img className="mx-auto h-full w-full" src={banner} alt="Amigo Driving Logo"
                        style={{
                            maskImage: 'linear-gradient(to right, transparent, black 2%, black 98%, transparent), linear-gradient(to bottom, transparent, black 10%, black 90%, transparent)',
                            maskComposite: 'intersect',
                            WebkitMaskImage: 'linear-gradient(to right, transparent, black 2%, black 98%, transparent), linear-gradient(to bottom, transparent, black 10%, black 90%, transparent)',
                            WebkitMaskComposite: 'source-in'
                        }}
                    />
                    <div className="text-center mt-6">
                        <h1 className="text-5xl font-semibold tracking-tight text-gray-900 sm:text-7xl">Amigo Driving</h1>
                        <p className="mt-6 text-lg leading-8 text-gray-600">Learn to drive with Amigo Driving! We offer comprehensive driving lessons for all skill levels. Book your lesson today and hit the road with confidence!</p>
                        <div className="mt-10 flex items-center justify-center gap-x-6">
                            <Link to="/bookings" className="rounded-md bg-blue-600 px-7 py-6 text-md font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600">Book Now</Link>
                            <Link to="/about" className="text-sm font-semibold leading-6 text-gray-900">Learn more <span aria-hidden="true">→</span></Link>
                        </div>
                    </div>
                </article>
                <aside aria-hidden="true" className="absolute inset-x-0 top-[calc(100%-13rem)] -z-10 transform-gpu overflow-hidden blur-3xl sm:top-[calc(100%-30rem)]">
                    <div style={{ "clipPath": "polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)" }} className="relative left-[calc(50%+3rem)] aspect-1155/678 w-144.5 -translate-x-1/2 bg-linear-to-tr from-[#ff80b5] to-[#9089fc] opacity-30 sm:left-[calc(50%+36rem)] sm:w-288.75"></div>
                </aside>
            </section>
        </main>
    );
}

export default Home;