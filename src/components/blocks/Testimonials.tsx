import { useState } from 'react';
import { SectionHeading } from '../ui/SectionHeading';

interface TestimonialProps {
  quote: string;
  name: string;
  title: string;
}

function TestimonialCard({ quote, name, title }: TestimonialProps) {
  return (
    <div className="relative w-[606px]">
      <div className="bg-transparent border border-green rounded-[45px] p-8 relative">
        <div className="absolute -bottom-4 left-12 w-0 h-0 border-l-[20px] border-l-transparent border-r-[20px] border-r-transparent border-t-[20px] border-t-green" />
        <p className="text-lg leading-[23px] text-white">{quote}</p>
      </div>
      <div className="mt-8 ml-12">
        <p className="text-green text-xl font-medium leading-[26px]">{name}</p>
        <p className="text-white text-lg leading-[23px]">{title}</p>
      </div>
    </div>
  );
}

export function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials: TestimonialProps[] = [
    {
      quote: '"We have been working with Positivus for the past year and have seen a significant increase in website traffic and leads as a result of their efforts. The team is professional, responsive, and truly cares about the success of our business. We highly recommend Positivus to any company looking to grow their online presence."',
      name: 'John Smith',
      title: 'Marketing Director at XYZ Corp',
    },
    {
      quote: '"Positivus has transformed our digital marketing strategy. Their data-driven approach and creative solutions have helped us reach new audiences and increase conversions. The team is always available and willing to go the extra mile."',
      name: 'Sarah Johnson',
      title: 'CEO at ABC Inc',
    },
    {
      quote: '"The team at Positivus is exceptional. They took the time to understand our unique needs and created a customized strategy that delivered real results. Our online sales have increased by 150% since we started working with them."',
      name: 'Michael Brown',
      title: 'E-commerce Manager at DEF Ltd',
    },
  ];

  return (
    <section className="py-[70px]">
      <SectionHeading
        title="Testimonials"
        description="Hear from Our Satisfied Clients: Read Our Testimonials to Learn More about Our Digital Marketing Services"
      />
      <div className="px-[100px] mt-10">
        <div className="bg-dark rounded-[45px] p-[84px] overflow-hidden">
          <div className="flex justify-center">
            <TestimonialCard {...testimonials[currentIndex]} />
          </div>
          <div className="flex items-center justify-center gap-[189px] mt-[124px]">
            <button
              onClick={() => setCurrentIndex(Math.max(0, currentIndex - 1))}
              className="text-white hover:text-green transition-colors disabled:opacity-50"
              disabled={currentIndex === 0}
              aria-label="Previous testimonial"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            <div className="flex gap-3">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentIndex(i)}
                  className={`w-[14px] h-[14px] rounded-full transition-colors ${
                    i === currentIndex ? 'bg-green' : 'bg-white'
                  }`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>
            <button
              onClick={() => setCurrentIndex(Math.min(testimonials.length - 1, currentIndex + 1))}
              className="text-white hover:text-green transition-colors disabled:opacity-50"
              disabled={currentIndex === testimonials.length - 1}
              aria-label="Next testimonial"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M9 18L15 12L9 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
