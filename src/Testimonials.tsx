import Navbar from "./Navbar";
import image1 from "./assets/images/driving-test-pass48.jpg";
import image2 from "./assets/images/driving-test-pass47.jpg";

const Testimonials = () => {
    return (
        <main className="bg-white">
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
            <section className="mx-auto max-w-7xl py-16 px-6 sm:py-24 lg:px-8">
                <div className="sm:text-center">
                    <h1 className="mt-1 text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">What our customers say</h1>
                   <article className="mt-3 text-md font-bold tracking-tight sm:text-5xl lg:text-2xl text-gray-500">As a driving instructor who aims for exellence, I am proud of the positive feedback I receive from my students. Here are some of their reviews:</article>
                </div>

                <article className="mt-10">
                    <div className="grid grid-cols-1 gap-y-10 sm:grid-cols-2 gap-x-6 lg:grid-cols-3 xl:gap-x-8">
                        <div className="bg-white rounded-lg shadow p-6">
                            <p className="text-gray-700 text-base">"Thoroughly enjoyed my experience with Ben. He's an extremely reliable, patient instructor who will only wish the best for you. Definitely would recommend!"</p>
                            <div className="mt-4 flex items-center">
                                <img className="w-10 h-10 rounded-full" src={image1} alt="Customer 1" />
                                <div className="ml-3">
                                    <p className="text-sm font-medium text-gray-900">Millie.</p>
                                    <p className="text-sm text-gray-500">Verified Student</p>
                                </div>
                            </div>
                        </div>
                        <div className="bg-white rounded-lg shadow p-6">
                            <p className="text-gray-700 text-base">"Massive congratulations to Lucy from Lightwater for passing her driving test on her 1st attempt with just a few minors! Would have been very surprised if she wouldn't have got it 1st time around. She is a good and safe driver 👍🏼Well done Lucy!"</p>
                            <div className="mt-4 flex items-center">
                                <img className="w-10 h-10 rounded-full" src={image2} alt="Customer 1" />
                                <div className="ml-3">
                                    <p className="text-sm font-medium text-gray-900">Millie.</p>
                                    <p className="text-sm text-gray-500">Verified Student</p>
                                </div>
                            </div>
                        </div>
                        <div className="bg-white rounded-lg shadow p-6">
                            <p className="text-gray-700 text-base">"I am incredibly pleased with my driving tutor, Ben. His wealth of experience, impressive skills, effective teaching methods, and exceptional patience and kindness have left a profound impact on my learning journey. I consider myself extremely fortunate to have him as my tutor as I embark on the path to becoming a skilled driver. Ben's extensive experience shines through in his teaching. His skillful approach to instruction has helped me grasp the intricacies of driving with clarity and confidence. His teaching methods are not only informative but also tailored to individual learning styles, making the process both enjoyable and effective. What truly stands out about Ben is his exceptional patience and kindness. Learning to drive can be intimidating, but Ben's reassuring demeanor and patient guidance have made each lesson a positive and comfortable experience. He creates an environment where questions are welcomed, mistakes are treated as opportunities to learn, and progress is celebrated. In my journey toward becoming a driver, having Ben as my tutor has been invaluable. I wholeheartedly recommend him to anyone seeking a skilled, patient, and supportive instructor who can transform the challenges of learning to drive into a rewarding and confidence-building experience"</p>
                            <div className="mt-4 flex items-center">
                                <img className="w-10 h-10 rounded-full" src={image1} alt="Customer 1" />
                                <div className="ml-3">
                                    <p className="text-sm font-medium text-gray-900">Millie.</p>
                                    <p className="text-sm text-gray-500">Verified Student</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </article>
            </section>
        </main>
    );
};
export default Testimonials;