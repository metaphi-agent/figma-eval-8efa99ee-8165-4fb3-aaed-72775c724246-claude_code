import { SectionHeading } from '../ui/SectionHeading';
import { ArrowLink } from '../ui/ArrowLink';

interface CaseStudyProps {
  description: string;
}

function CaseStudy({ description }: CaseStudyProps) {
  return (
    <div className="flex flex-col gap-5 max-w-[286px]">
      <p className="text-lg leading-[23px] text-white">{description}</p>
      <ArrowLink text="Learn more" variant="green" />
    </div>
  );
}

export function CaseStudies() {
  const cases = [
    'For a local restaurant, we implemented a targeted PPC campaign that resulted in a 50% increase in website traffic and a 25% increase in sales.',
    'For a B2B software company, we developed an SEO strategy that resulted in a first page ranking for key keywords and a 200% increase in organic traffic.',
    'For a national retail chain, we created a social media marketing campaign that increased followers by 25% and generated a 20% increase in online sales.',
  ];

  return (
    <section id="use-cases" className="py-[70px]">
      <SectionHeading
        title="Case Studies"
        description="Explore Real-Life Examples of Our Proven Digital Marketing Success through Our Case Studies"
      />
      <div className="px-[100px] mt-10">
        <div className="bg-dark rounded-[45px] px-[60px] py-[70px] flex items-stretch gap-16">
          {cases.map((description, i) => (
            <div key={i} className="flex items-stretch gap-16">
              <CaseStudy description={description} />
              {i < cases.length - 1 && (
                <div className="w-px bg-white self-stretch" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
