import { SectionHeading } from '../ui/SectionHeading';
import { ArrowLink } from '../ui/ArrowLink';

interface ServiceCardProps {
  title: string[];
  image: string;
  bgColor: 'grey' | 'green' | 'dark';
  textColor?: 'dark' | 'white';
}

function ServiceCard({ title, image, bgColor, textColor = 'dark' }: ServiceCardProps) {
  const bgColors = {
    grey: 'bg-grey',
    green: 'bg-green',
    dark: 'bg-dark',
  };

  const textColors = {
    dark: 'text-dark',
    white: 'text-white',
  };

  const headingBg = bgColor === 'dark' ? 'bg-white text-dark' : bgColor === 'green' ? 'bg-dark text-white' : 'bg-green text-dark';

  return (
    <div
      className={`flex items-center justify-between p-[50px] rounded-[45px] border border-dark shadow-[0_5px_0_#191A23] ${bgColors[bgColor]} w-[600px] min-h-[310px]`}
    >
      <div className="flex flex-col justify-between h-full gap-[93px]">
        <div className="flex flex-col gap-0">
          {title.map((line, i) => (
            <span key={i} className={`${headingBg} px-1 rounded-[7px] text-[30px] font-medium leading-[38px] w-fit`}>
              {line}
            </span>
          ))}
        </div>
        <ArrowLink
          text="Learn more"
          variant={textColor === 'white' ? 'white' : 'dark'}
        />
      </div>
      <img
        src={image}
        alt={title.join(' ')}
        className="w-[210px] h-auto"
        loading="lazy"
      />
    </div>
  );
}

export function Services() {
  const services: ServiceCardProps[] = [
    { title: ['Search engine', 'optimization'], image: './assets/images/service-seo.png', bgColor: 'grey' },
    { title: ['Pay-per-click', 'advertising'], image: './assets/images/service-ppc.png', bgColor: 'green' },
    { title: ['Social Media', 'Marketing'], image: './assets/images/service-social-media.png', bgColor: 'dark', textColor: 'white' },
    { title: ['Email', 'Marketing'], image: './assets/images/service-email.png', bgColor: 'grey' },
    { title: ['Content', 'Creation'], image: './assets/images/service-analytics.png', bgColor: 'green' },
    { title: ['Analytics and', 'Tracking'], image: './assets/images/service-content.png', bgColor: 'dark', textColor: 'white' },
  ];

  return (
    <section id="services" className="py-[70px]">
      <SectionHeading
        title="Services"
        description="At our digital marketing agency, we offer a range of services to help businesses grow and succeed online. These services include:"
      />
      <div className="flex flex-col gap-10 px-[100px] mt-10">
        <div className="flex gap-10">
          {services.slice(0, 2).map((service, i) => (
            <ServiceCard key={i} {...service} />
          ))}
        </div>
        <div className="flex gap-10">
          {services.slice(2, 4).map((service, i) => (
            <ServiceCard key={i} {...service} />
          ))}
        </div>
        <div className="flex gap-10">
          {services.slice(4, 6).map((service, i) => (
            <ServiceCard key={i} {...service} />
          ))}
        </div>
      </div>
    </section>
  );
}
