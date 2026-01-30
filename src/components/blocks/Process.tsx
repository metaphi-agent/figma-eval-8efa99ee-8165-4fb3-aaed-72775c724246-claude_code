import { useState } from 'react';
import { SectionHeading } from '../ui/SectionHeading';

interface ProcessStepProps {
  number: string;
  title: string;
  description: string;
  isOpen: boolean;
  onToggle: () => void;
}

function ProcessStep({ number, title, description, isOpen, onToggle }: ProcessStepProps) {
  const bgColor = isOpen ? 'bg-green' : 'bg-grey';

  return (
    <div
      className={`${bgColor} rounded-[45px] border border-dark shadow-[0_5px_0_#191A23] transition-all duration-300`}
    >
      <div
        className="flex items-center justify-between px-[60px] py-[41px] cursor-pointer"
        onClick={onToggle}
      >
        <div className="flex items-center gap-[25px]">
          <span className="text-[60px] font-medium leading-[77px]">{number}</span>
          <span className="text-[30px] font-medium leading-[38px]">{title}</span>
        </div>
        <button
          className="w-[58px] h-[58px] rounded-full bg-grey border border-dark flex items-center justify-center transition-transform"
          aria-label={isOpen ? 'Collapse' : 'Expand'}
        >
          <svg
            width="18"
            height={isOpen ? '6' : '18'}
            viewBox={isOpen ? '0 0 18 6' : '0 0 18 18'}
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {isOpen ? (
              <path d="M0 3C0 1.34315 1.34315 0 3 0H15C16.6569 0 18 1.34315 18 3C18 4.65685 16.6569 6 15 6H3C1.34315 6 0 4.65685 0 3Z" fill="black"/>
            ) : (
              <>
                <path d="M0 9C0 7.34315 1.34315 6 3 6H15C16.6569 6 18 7.34315 18 9C18 10.6569 16.6569 12 15 12H3C1.34315 12 0 10.6569 0 9Z" fill="black"/>
                <path d="M9 0C10.6569 0 12 1.34315 12 3V15C12 16.6569 10.6569 18 9 18C7.34315 18 6 16.6569 6 15V3C6 1.34315 7.34315 0 9 0Z" fill="black"/>
              </>
            )}
          </svg>
        </button>
      </div>
      {isOpen && (
        <>
          <div className="mx-[60px] h-px bg-black" />
          <div className="px-[60px] py-[30px]">
            <p className="text-lg leading-[23px]">{description}</p>
          </div>
        </>
      )}
    </div>
  );
}

export function Process() {
  const [openIndex, setOpenIndex] = useState(0);

  const steps = [
    {
      number: '01',
      title: 'Consultation',
      description: 'During the initial consultation, we will discuss your business goals and objectives, target audience, and current marketing efforts. This will allow us to understand your needs and tailor our services to best fit your requirements.',
    },
    {
      number: '02',
      title: 'Research and Strategy Development',
      description: 'Our team conducts thorough market research and competitor analysis to develop a comprehensive digital marketing strategy tailored to your business goals.',
    },
    {
      number: '03',
      title: 'Implementation',
      description: 'We execute the agreed-upon strategy across all relevant channels, implementing campaigns with precision and attention to detail.',
    },
    {
      number: '04',
      title: 'Monitoring and Optimization',
      description: 'We continuously monitor campaign performance, making data-driven adjustments to optimize results and maximize your ROI.',
    },
    {
      number: '05',
      title: 'Reporting and Communication',
      description: 'Regular reporting keeps you informed about campaign progress, with clear metrics and insights into what\'s working and areas for improvement.',
    },
    {
      number: '06',
      title: 'Continual Improvement',
      description: 'Based on performance data and market trends, we continuously refine and enhance our strategies to ensure sustained growth and success.',
    },
  ];

  return (
    <section className="py-[70px]">
      <SectionHeading
        title="Our Working Process"
        description="Step-by-Step Guide to Achieving Your Business Goals"
      />
      <div className="flex flex-col gap-[30px] px-[100px] mt-10">
        {steps.map((step, i) => (
          <ProcessStep
            key={step.number}
            {...step}
            isOpen={openIndex === i}
            onToggle={() => setOpenIndex(openIndex === i ? -1 : i)}
          />
        ))}
      </div>
    </section>
  );
}
