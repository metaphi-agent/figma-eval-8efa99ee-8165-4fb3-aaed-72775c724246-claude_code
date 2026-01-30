import Button from '../ui/Button';

export default function Team() {
  const teamMembers = [
    { name: 'John Smith', role: 'CEO and Founder', experience: '10+ years of experience in digital marketing. Expertise in SEO, PPC, and content strategy' },
    { name: 'Jane Doe', role: 'Director of Operations', experience: '7+ years of experience in project management and team leadership. Strong organizational and communication skills' },
    { name: 'Michael Brown', role: 'Senior SEO Specialist', experience: '5+ years of experience in SEO and content creation. Proficient in keyword research and on-page optimization' },
    { name: 'Emily Johnson', role: 'PPC Manager', experience: '3+ years of experience in paid search advertising. Skilled in campaign management and performance analysis' },
    { name: 'Brian Williams', role: 'Social Media Specialist', experience: '4+ years of experience in social media marketing. Proficient in creating and scheduling content, analyzing metrics, and building engagement' },
    { name: 'Sarah Kim', role: 'Content Creator', experience: '2+ years of experience in writing and editing. Skilled in creating compelling, SEO-optimized content for various industries' }
  ];

  return (
    <section className="w-full px-[100px] py-[70px]">
      {/* Section Header */}
      <div className="flex items-center gap-10 mb-[80px]">
        <div className="px-[7px] py-1 bg-[#B9FF66] rounded-[7px]">
          <h2 className="text-[40px] font-medium">Team</h2>
        </div>
        <p className="text-lg max-w-[473px]">
          Meet the skilled and experienced team behind our successful digital marketing strategies
        </p>
      </div>

      {/* Team Grid */}
      <div className="flex flex-col gap-10 mb-10">
        {/* Row 1 */}
        <div className="flex gap-10">
          {teamMembers.slice(0, 3).map((member, index) => (
            <div
              key={index}
              className="flex-1 rounded-[45px] border border-[#191A23] shadow-[0_5px_0_0_#191A23] p-[40px]"
            >
              <div className="flex items-end gap-5 mb-[28px]">
                <div className="w-[102px] h-[102px] rounded-full bg-[#F3F3F3] flex items-center justify-center overflow-hidden">
                  <div className="w-full h-full bg-gray-200 flex items-center justify-center text-4xl">
                    👤
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-medium mb-1">{member.name}</h3>
                  <p className="text-lg">{member.role}</p>
                </div>
                <button className="ml-auto w-[34px] h-[34px] rounded-full bg-black flex items-center justify-center hover:bg-gray-800 transition-colors">
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path d="M0 0H20V20H0V0Z" fill="#B9FF66" />
                    <text x="10" y="15" textAnchor="middle" fill="black" fontSize="12">in</text>
                  </svg>
                </button>
              </div>
              <div className="w-full h-[1px] bg-black mb-[28px]" />
              <p className="text-lg leading-relaxed">{member.experience}</p>
            </div>
          ))}
        </div>

        {/* Row 2 */}
        <div className="flex gap-10">
          {teamMembers.slice(3, 6).map((member, index) => (
            <div
              key={index}
              className="flex-1 rounded-[45px] border border-[#191A23] shadow-[0_5px_0_0_#191A23] p-[40px]"
            >
              <div className="flex items-end gap-5 mb-[28px]">
                <div className="w-[102px] h-[102px] rounded-full bg-[#F3F3F3] flex items-center justify-center overflow-hidden">
                  <div className="w-full h-full bg-gray-200 flex items-center justify-center text-4xl">
                    👤
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-medium mb-1">{member.name}</h3>
                  <p className="text-lg">{member.role}</p>
                </div>
                <button className="ml-auto w-[34px] h-[34px] rounded-full bg-black flex items-center justify-center hover:bg-gray-800 transition-colors">
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path d="M0 0H20V20H0V0Z" fill="#B9FF66" />
                    <text x="10" y="15" textAnchor="middle" fill="black" fontSize="12">in</text>
                  </svg>
                </button>
              </div>
              <div className="w-full h-[1px] bg-black mb-[28px]" />
              <p className="text-lg leading-relaxed">{member.experience}</p>
            </div>
          ))}
        </div>
      </div>

      {/* See all team button */}
      <div className="flex justify-end">
        <Button variant="primary">See all team</Button>
      </div>
    </section>
  );
}
