import Navbar from './Navbar';
const LessonAreas = () => {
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
            <section className="mx-auto max-w-7xl py-16 px-6 sm:py-24 lg:px-8">
                <div className="mt-6 text-lg leading-8 text-gray-600">
                    <p className="mt-3 text-md font-bold tracking-tight sm:text-5xl lg:text-2xl text-gray-500">Our instructors are experienced in teaching in a variety of environments, so you can be confident that you'll receive high-quality instruction no matter where you choose to take your lessons.</p>
                    <h1 className="text-center text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">Lesson Areas</h1>
                </div>
                <article className="grid grid-cols-2 gap-8 sm:grid-cols-2 lg:grid-cols-2 p-6 rounded-lg mt-8">
                    <div className="border border-gray-200 rounded-lg p-6">
                        <p>We offer driving lessons in the following areas:</p>
                        <ul>
                            <li className="list-disc ml-5 hover:bg-gray-200">Ascot	SL5</li>
                            <li className="list-disc ml-5 hover:bg-gray-200">Bagshot	GU19</li>
                            <li className="list-disc ml-5 hover:bg-gray-200">Bracknell	RG12</li>
                            <li className="list-disc ml-5 hover:bg-gray-200">Camberley	GU15</li>
                        </ul>
                    </div>
                    <div className="border border-gray-200 rounded-lg p-6">
                        <p>The nearest driving test centres are at the following locations:</p>
                        <ul>
                            <li className="list-disc ml-5 hover:bg-gray-200">Chertsey (London)	Unit 4,
                                The Forum,
                                Hanworth Lane,
                                Chertsey,
                                KT16 9JX</li>
                            <li className="list-disc ml-5 hover:bg-gray-200">Basingstoke	Brighton Hill Centre
                                Basingstoke
                                RG22 4LR</li>
                            <li className="list-disc ml-5 hover:bg-gray-200">Farnborough	35 Hercules Way,
                                Aerospace Boulevard,
                                Unit C1,
                                Cirrus,
                                Farnborough.
                                GU14 6UU</li>
                            <li className="list-disc ml-5 hover:bg-gray-200">Guildford	Slyfield Industrial Estate,
                                off Moorfield Road,
                                Guildford
                                GU1 1SA</li>
                            <li className="list-disc ml-5 hover:bg-gray-200">Reading	220 Elgar Road South,
                                Reading
                                RG2 0BW</li>
                            <li className="list-disc ml-5 hover:bg-gray-200">Slough (London)	12 Waterside Drive,
                                Slough
                                SL3 6EZ</li>
                        </ul>
                    </div>
                </article>
            </section>
        </main>
    );
}

export default LessonAreas;