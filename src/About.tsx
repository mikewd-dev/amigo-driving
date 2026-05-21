import learner from "./assets/images/pupil-driving-lesson.jpg";
import Navbar from './Navbar';
const About = () => {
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
      <section className="mx-auto max-w-6xl px-6 py-16 lg:py-24 grid gap-12 lg:grid-cols-2 items-center">

        <div>
          <img
            src={learner}
            alt="Learner in driving lesson"
            className="w-full h-full max-w-md mx-auto rounded-xl shadow-md object-cover"
          />
        </div>

        <article>

          <div className="border-b border-gray-200 pb-6">
            <h1 className="text-4xl sm:text-5xl font-semibold text-gray-900">
              About Amigo Driving
            </h1>
          </div>


          <div className="mt-6 space-y-5 text-lg leading-8 text-gray-600">
            <p>
              Hi, I’m Beni, the instructor behind Amigo Driving. I provide one-to-one
              driving lessons designed to help you become a safe, confident and
              independent driver.
            </p>

            <p>
              Every lesson is tailored to you — whether you're a complete
              beginner or looking to improve specific skills. My focus is not
              just on passing your test, but making sure you feel comfortable and
              in control on the road.
            </p>

            <p>
              Learning to drive can feel overwhelming at first, so I aim to
              create a relaxed and supportive environment where you can progress
              at your own pace.
            </p>
          </div>


          <div className="mt-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-3">
              What I offer
            </h2>

            <ul className="list-disc pl-6 space-y-3 text-lg text-gray-600">
              <li>Structured lessons tailored to your experience level</li>
              <li>Manual and automatic driving lessons available</li>
              <li>Help with test preparation and real test routes</li>
              <li>Calm, patient and professional teaching style</li>
              <li>Flexible hourly lessons to suit your schedule</li>
            </ul>
          </div>

          <div className="mt-8 bg-indigo-50 border border-indigo-100 rounded-lg p-6 text-gray-700">
            <p className="font-medium">Why choose Amigo Driving?</p>
            <ul className="mt-3 space-y-2 text-sm">
              <li>✔️ One-to-one personalised lessons</li>
              <li>✔️ Friendly and patient approach</li>
              <li>✔️ Focus on confidence, not just passing</li>
            </ul>
          </div>
        </article>
      </section>
    </main>
  );
};

export default About;