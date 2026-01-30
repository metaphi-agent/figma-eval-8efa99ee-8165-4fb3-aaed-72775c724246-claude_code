import { useState } from 'react';

export default function WorkingProcess() {
  const [openIndex, setOpenIndex] = useState(0);

  const processes = [
    {
      number: '01',
      title: 'Consultation',
      description: 'During the initial consultation, we will discuss your business goals and objectives, target audience, and current marketing efforts. This will allow us to understand your needs and tailor our services to best fit your requirements.'
    },
    {
      number: '02',
      title: 'Research and Strategy Development',
      description: 'We conduct thorough research and develop a comprehensive strategy tailored to your business objectives.'
    },
    {
      number: '03',
      title: 'Implementation',
      description: 'Our team implements the strategy with precision and attention to detail.'
    },
    {
      number: '04',
      title: 'Monitoring and Optimization',
      description: 'We continuously monitor performance and optimize for better results.'
    },
    {
      number: '05',
      title: 'Reporting and Communication',
      description: 'Regular reports and open communication keep you informed of progress.'
    },
    {
      number: '06',
      title: 'Continual Improvement',
      description: 'We constantly refine our approach to ensure ongoing success.'
    }
  ];

  return (
    <section className="w-full px-[100px] py-[70px]">
      {/* Section Header */}
      <div className="flex items-center gap-10 mb-[80px]">
        <div className="px-[7px] py-1 bg-[#B9FF66] rounded-[7px]">
          <h2 className="text-[40px] font-medium">Our Working Process</h2>
        </div>
        <p className="text-lg max-w-[292px]">
          Step-by-Step Guide to Achieving Your Business Goals
        </p>
      </div>

      {/* Accordion */}
      <div className="flex flex-col gap-[30px]">
        {processes.map((process, index) => (
          <div
            key={index}
            className={`${
              openIndex === index ? 'bg-[#B9FF66]' : 'bg-[#F3F3F3]'
            } rounded-[45px] border border-[#191A23] shadow-[0_5px_0_0_#191A23] transition-all duration-300`}
          >
            <button
              onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
              className="w-full px-[60px] py-[41px] flex items-center justify-between"
            >
              <div className="flex items-center gap-[25px]">
                <span className="text-[60px] font-medium">{process.number}</span>
                <span className="text-[30px] font-medium">{process.title}</span>
              </div>
              <div
                className={`w-[58px] h-[58px] rounded-full border border-[#191A23] flex items-center justify-center transition-transform duration-300 ${
                  openIndex === index ? 'rotate-0' : 'rotate-0'
                }`}
              >
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 22 22"
                  fill="none"
                  className={`transition-transform duration-300 ${openIndex === index ? 'rotate-180' : ''}`}
                >
                  {openIndex === index ? (
                    <path d="M1 11H21" stroke="#000" strokeWidth="2" />
                  ) : (
                    <>
                      <path d="M1 11H21" stroke="#000" strokeWidth="2" />
                      <path d="M11 1V21" stroke="#000" strokeWidth="2" />
                    </>
                  )}
                </svg>
              </div>
            </button>
            {openIndex === index && (
              <div className="px-[60px] pb-[41px] pt-0">
                <div className="w-full h-[1px] bg-[#191A23] mb-[30px]" />
                <p className="text-lg leading-relaxed">{process.description}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
