import { useState } from "react";
import Navbar from "./Navbar";
import image1 from "./assets/images/driving-test-pass48.jpg";
import image2 from "./assets/images/driving-test-pass47.jpg";

interface TestimonialCardProps {
  quote: string;
  author: string;
  role: string;
  image: string;
  maxLength?: number; // The '?' means this prop is optional
}
const TestimonialCard = ({ quote, author, role, image, maxLength = 150 }: TestimonialCardProps) => {
  const [isExpanded, setIsExpanded] = useState(false);

  // If the text is short, just show it cleanly without a button
  if (quote.length <= maxLength) {
    return (
      <div className="bg-white rounded-lg shadow p-6 flex flex-col justify-between">
        <p className="text-gray-700 text-base">"{quote}"</p>
        <div className="mt-4 flex items-center">
          <img className="w-10 h-10 rounded-full object-cover" src={image} alt={author} />
          <div className="ml-3">
            <p className="text-sm font-medium text-gray-900">{author}</p>
            <p className="text-sm text-gray-500">{role}</p>
          </div>
        </div>
      </div>
    );
  }

  const displayText = isExpanded ? quote : `${quote.substring(0, maxLength)}...`;

  return (
    <div className="bg-white rounded-lg shadow p-6 flex flex-col justify-between">
      <div>
        <p className="text-gray-700 text-base">
          "{displayText}"
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="text-blue-600 hover:text-blue-800 font-semibold focus:outline-none ml-2 text-sm inline-block"
          >
            {isExpanded ? 'Show less' : 'Read more'}
          </button>
        </p>
      </div>
      
      <div className="mt-4 flex items-center">
        <img className="w-10 h-10 rounded-full object-cover" src={image} alt={author} />
        <div className="ml-3">
          <p className="text-sm font-medium text-gray-900">{author}</p>
          <p className="text-sm text-gray-500">{role}</p>
        </div>
      </div>
    </div>
  );
};

// 2. Main Page Component
const Testimonials = () => {
  return (
    <main className="bg-white min-h-screen pt-20">
      <header className="absolute inset-x-0 top-0 z-50">
        <Navbar />
      </header>
      
      <section className="mx-auto max-w-7xl py-16 px-6 sm:py-24 lg:px-8">
        <div className="sm:text-center">
          <h1 className="mt-1 text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
            What our customers say
          </h1>
          <p className="mt-3 text-md font-medium text-gray-500 max-w-2xl sm:mx-auto lg:text-xl">
            As a driving instructor who aims for excellence, I am proud of the positive feedback I receive from my students. Here are some of their reviews:
          </p>
        </div>

        <article className="mt-10">
          <div className="grid grid-cols-1 gap-y-10 sm:grid-cols-2 gap-x-6 lg:grid-cols-3 xl:gap-x-8">
            
            <TestimonialCard 
              quote="Thoroughly enjoyed my experience with Ben. He's an extremely reliable, patient instructor who will only wish the best for you. Definitely would recommend!"
              author="Millie"
              role="Verified Student"
              image={image1}
              maxLength={150}
            />

            <TestimonialCard 
              quote="Massive congratulations to Lucy from Lightwater for passing her driving test on her 1st attempt with just a few minors! Would have been very surprised if she wouldn't have got it 1st time around. She is a good and safe driver 👍🏼 Well done Lucy!"
              author="Lucy"
              role="Verified Student"
              image={image2}
              maxLength={150}
            />

            <TestimonialCard 
              quote="I am incredibly pleased with my driving tutor, Ben. His wealth of experience, impressive skills, effective teaching methods, and exceptional patience and kindness have left a profound impact on my learning journey. I consider myself extremely fortunate to have him as my tutor as I embark on the path to becoming a skilled driver. Ben's extensive experience shines through in his teaching. His skillful approach to instruction has helped me grasp the intricacies of driving with clarity and confidence. His teaching methods are not only informative but also tailored to individual learning styles, making the process both enjoyable and effective. What truly stands out about Ben is his exceptional patience and kindness. Learning to drive can be intimidating, but Ben's reassuring demeanor and patient guidance have made each lesson a positive and comfortable experience. He creates an environment where questions are welcomed, mistakes are treated as opportunities to learn, and progress is celebrated. In my journey toward becoming a driver, having Ben as my tutor has been invaluable. I wholeheartedly recommend him to anyone seeking a skilled, patient, and supportive instructor who can transform the challenges of learning to drive into a rewarding and confidence-building experience."
              author="Aiden"
              role="Verified Student"
              image={image1}
              maxLength={150}
            />

          </div>
        </article>
      </section>
    </main>
  );
};

export default Testimonials;