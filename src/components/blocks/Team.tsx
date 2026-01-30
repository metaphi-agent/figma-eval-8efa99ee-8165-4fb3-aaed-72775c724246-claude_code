import { SectionHeading } from '../ui/SectionHeading';
import { Button } from '../ui/Button';

interface TeamMemberProps {
  name: string;
  title: string;
  description: string;
  image: string;
}

function TeamMember({ name, title, description, image }: TeamMemberProps) {
  return (
    <div className="bg-white rounded-[45px] border border-dark shadow-[0_5px_0_#191A23] p-[35px] pt-[40px] pb-[40px] w-[387px]">
      <div className="flex items-end justify-between mb-[28px]">
        <div className="flex items-end gap-5">
          <img
            src={image}
            alt={name}
            className="w-[102px] h-[102px] rounded-full object-cover grayscale"
            loading="lazy"
          />
          <div>
            <h4 className="text-xl font-medium leading-[26px]">{name}</h4>
            <p className="text-lg leading-[23px]">{title}</p>
          </div>
        </div>
        <a href="#" className="w-[34px] h-[34px] bg-dark rounded-full flex items-center justify-center hover:bg-green transition-colors group">
          <svg width="17" height="17" viewBox="0 0 17 17" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0.46875 5.66602H3.69792V16.5316H0.46875V5.66602Z" fill="#B9FF66" className="group-hover:fill-dark"/>
            <path d="M13.3156 5.66602C11.1969 5.66602 10.4771 7.00456 10.1563 7.62435V5.66602H6.92708V16.5316H10.1563V10.6191C10.1563 9.23227 10.9637 8.31706 12.0573 8.31706C13.15 8.31706 13.7708 9.15456 13.7708 10.6191V16.5316H17V10.1399C17 6.86748 15.4344 5.66602 13.3156 5.66602Z" fill="#B9FF66" className="group-hover:fill-dark"/>
            <path d="M2.08333 4.02018C3.15 4.02018 4.01562 3.15456 4.01562 2.08789C4.01562 1.02122 3.15 0.155601 2.08333 0.155601C1.01667 0.155601 0.151039 1.02122 0.151039 2.08789C0.151039 3.15456 1.01667 4.02018 2.08333 4.02018Z" fill="#B9FF66" className="group-hover:fill-dark"/>
          </svg>
        </a>
      </div>
      <div className="h-px bg-black mb-[28px]" />
      <p className="text-lg leading-[23px]">{description}</p>
    </div>
  );
}

export function Team() {
  const team: TeamMemberProps[] = [
    {
      name: 'John Smith',
      title: 'CEO and Founder',
      description: '10+ years of experience in digital marketing. Expertise in SEO, PPC, and content strategy',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face',
    },
    {
      name: 'Jane Doe',
      title: 'Director of Operations',
      description: '7+ years of experience in project management and team leadership. Strong organizational and communication skills',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop&crop=face',
    },
    {
      name: 'Michael Brown',
      title: 'Senior SEO Specialist',
      description: '5+ years of experience in SEO and content creation. Proficient in keyword research and on-page optimization',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face',
    },
    {
      name: 'Emily Johnson',
      title: 'PPC Manager',
      description: '3+ years of experience in paid search advertising. Skilled in campaign management and performance analysis',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop&crop=face',
    },
    {
      name: 'Brian Williams',
      title: 'Social Media Manager',
      description: '4+ years of experience in social media marketing. Proficient in creating and scheduling content, analyzing metrics, and building engagement',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop&crop=face',
    },
    {
      name: 'Sarah Kim',
      title: 'Content Creator',
      description: '2+ years of experience in writing and editing. Skilled in creating compelling, SEO-optimized content for various industries',
      image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&h=200&fit=crop&crop=face',
    },
  ];

  return (
    <section id="about-us" className="py-[70px]">
      <SectionHeading
        title="Team"
        description="Meet the skilled and experienced team behind our successful digital marketing strategies"
      />
      <div className="px-[100px] mt-10">
        <div className="flex flex-wrap gap-10">
          {team.slice(0, 3).map((member) => (
            <TeamMember key={member.name} {...member} />
          ))}
        </div>
        <div className="flex flex-wrap gap-10 mt-10">
          {team.slice(3, 6).map((member) => (
            <TeamMember key={member.name} {...member} />
          ))}
        </div>
      </div>
      <div className="flex justify-end px-[100px] mt-10">
        <Button>See all team</Button>
      </div>
    </section>
  );
}
