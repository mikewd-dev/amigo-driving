import Navbar from "./Navbar";

const Terms = () => {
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
            <section className="mx-auto py-16 px-6 sm:py-24 lg:px-8 lg:text-center">
                <div className="space-y-6 w-full max-w-3xl mx-auto text-left">
                    <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">Terms and Conditions</h2>
                    <p className="mt-6 text-lg leading-8 text-gray-600">Welcome to Amigo Driving! These terms and conditions outline the rules and regulations for the use of our website and services. By accessing this website, we assume you accept these terms and conditions. Do not continue to use Amigo Driving if you do not agree to all of the terms and conditions stated on this page.</p>
                </div>
                <div className="space-y-6 w-full max-w-3xl mx-auto text-left">
                    <h3 className="mt-10 text-2xl font-bold tracking-tight text-gray-900">License</h3>
                    <div className="mt-6 text-lg leading-8 text-gray-600">
                    <p className="mt-6 text-lg leading-8 text-gray-600">
                        Unless otherwise stated, Amigo Driving and/or its licensors own the intellectual property rights for all material on Amigo Driving. All intellectual property rights are reserved. You may access this from Amigo Driving for your own personal use subjected to restrictions set in these terms and conditions. You must not:
                    </p>
                    <ul className="list-disc pl-6 space-y-3 text-lg text-gray-600">
                        <li className="list-none">1. Republish material from Amigo Driving</li>
                        <li className="list-none">2. Sell, rent or sub-license material from Amigo Driving</li>
                        <li className="list-none">3. Reproduce, duplicate or copy material from Amigo Driving</li>
                        <li className="list-none">4. Redistribute content from Amigo Driving</li>
                    </ul>
                    </div>
                </div>
                <div className="space-y-6 w-full max-w-3xl mx-auto text-left">
                    <h3 className="mt-10 text-2xl font-bold tracking-tight text-gray-900">User Comments</h3>
                    <p className="mt-6 text-lg leading-8 text-gray-600">
                        This Agreement shall begin on the date hereof. Certain parts of this website offer the opportunity for users to post and exchange opinions and information in certain areas of the website. Amigo Driving does not filter, edit, publish or review Comments prior to their presence on the
                        website. Comments do not reflect the views and opinions of Amigo Driving, its agents and/or affiliates. Comments reflect the views and opinions of the person who post their views and opinions. To the extent permitted by applicable laws, Amigo Driving shall not be liable for the Comments or for any liability, damages or expenses caused and/or suffered as a result of any use of and/or posting of and/or appearance of the Comments on this website.
                    </p>
                </div>
                <div className="space-y-6 w-full max-w-3xl mx-auto text-left">
                    <h3 className="mt-10 text-2xl font-bold tracking-tight text-gray-900">Hyperlinking to our Content</h3>
                    <p className="mt-6 text-lg leading-8 text-gray-600">
                        The following organizations may link to our Website without prior written approval:
                    </p>
                    <ul className="list-disc pl-6 space-y-3 text-lg text-gray-600">
                        <li>Government agencies;</li>
                        <li>Search engines;</li>
                        <li>News organizations;</li>
                        <li>Online directory distributors may link to our Website in the same manner as they hyperlink to the Websites of other listed businesses; and</li>
                        <li>System wide Accredited Businesses except soliciting non-profit organizations, charity shopping malls, and charity fundraising groups which may not hyperlink to our Web site.</li>
                    </ul>
                </div>
            </section>
        </main>
    )
}

export default Terms;