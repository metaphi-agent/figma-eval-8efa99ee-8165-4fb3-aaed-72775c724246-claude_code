export default function CaseStudies() {
  const caseStudies = [
    'For a local restaurant, we implemented a targeted PPC campaign that resulted in a 50% increase in website traffic and a 25% increase in sales.',
    'For a B2B software company, we developed an SEO strategy that resulted in a first page ranking for key keywords and a 200% increase in organic traffic.',
    'For a national retail chain, we created a social media marketing campaign that increased followers by 25% and generated a 20% increase in online sales.'
  ];

  return (
    <section className="w-full px-[100px] py-[70px]">
      {/* Section Header */}
      <div className="flex items-center gap-10 mb-[80px]">
        <div className="px-[7px] py-1 bg-[#B9FF66] rounded-[7px]">
          <h2 className="text-[40px] font-medium">Case Studies</h2>
        </div>
        <p className="text-lg max-w-[580px]">
          Explore Real-Life Examples of Our Proven Digital Marketing Success through Our Case Studies
        </p>
      </div>

      {/* Case Studies Cards */}
      <div className="bg-[#191A23] rounded-[45px] p-[70px]">
        <div className="flex gap-16 items-center">
          {caseStudies.map((study, index) => (
            <div key={index} className="flex-1">
              <p className="text-white text-lg leading-relaxed mb-5">
                {study}
              </p>
              <button className="text-[#B9FF66] flex items-center gap-2 hover:gap-3 transition-all">
                <span>Learn more</span>
                <svg width="21" height="20" viewBox="0 0 21 20" fill="none">
                  <path
                    d="M1.25 10H19.25M19.25 10L10.25 1M19.25 10L10.25 19"
                    stroke="#B9FF66"
                    strokeWidth="2"
                  />
                </svg>
              </button>
              {index < caseStudies.length - 1 && (
                <div className="absolute right-0 top-0 bottom-0 w-[1px] bg-white opacity-20" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
