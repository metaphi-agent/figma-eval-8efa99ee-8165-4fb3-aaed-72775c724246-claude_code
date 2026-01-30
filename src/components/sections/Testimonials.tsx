import { useState } from 'react';

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      text: "We have been working with Positivus for the past year and have seen a significant increase in website traffic and leads as a result of their efforts. The team is professional, responsive, and truly cares about the success of our business. We highly recommend Positivus to any company looking to grow their online presence.",
      author: 'John Smith',
      company: 'Marketing Director at XYZ Corp'
    },
    {
      text: "Positivus has transformed our digital marketing strategy. Their expertise and dedication have led to remarkable results in our online engagement and conversions.",
      author: 'Jane Doe',
      company: 'CEO at ABC Company'
    },
    {
      text: "The team at Positivus goes above and beyond to deliver exceptional results. Their innovative approach has helped us reach new heights in our digital presence.",
      author: 'Michael Brown',
      company: 'Founder at Tech Startup'
    }
  ];

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="w-full px-[100px] py-[70px]">
      {/* Section Header */}
      <div className="flex items-center gap-10 mb-[80px]">
        <div className="px-[7px] py-1 bg-[#B9FF66] rounded-[7px]">
          <h2 className="text-[40px] font-medium">Testimonials</h2>
        </div>
        <p className="text-lg max-w-[473px]">
          Hear from Our Satisfied Clients: Read Our Testimonials to Learn More about Our Digital Marketing Services
        </p>
      </div>

      {/* Testimonial Carousel */}
      <div className="bg-[#191A23] rounded-[45px] px-[84px] py-[84px] relative">
        <div className="max-w-[900px] mx-auto">
          {/* Testimonial Content */}
          <div className="mb-12 relative">
            <div className="absolute -top-4 -left-4 text-[#B9FF66] text-6xl">"</div>
            <p className="text-white text-lg leading-relaxed text-center relative z-10 px-8">
              {testimonials[currentIndex].text}
            </p>
          </div>

          {/* Author */}
          <div className="text-center mb-8">
            <p className="text-[#B9FF66] text-xl font-medium">{testimonials[currentIndex].author}</p>
            <p className="text-white text-lg">{testimonials[currentIndex].company}</p>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-6">
            <button
              onClick={prevSlide}
              className="w-12 h-12 rounded-full border border-white flex items-center justify-center hover:bg-white hover:text-[#191A23] transition-colors"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2" />
              </svg>
            </button>

            {/* Dots */}
            <div className="flex gap-3">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-3 h-3 rounded-full transition-colors ${
                    index === currentIndex ? 'bg-[#B9FF66]' : 'bg-white/30'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={nextSlide}
              className="w-12 h-12 rounded-full border border-white flex items-center justify-center hover:bg-white hover:text-[#191A23] transition-colors"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M9 18L15 12L9 6" stroke="currentColor" strokeWidth="2" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
