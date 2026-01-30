import Button from '../ui/Button';

export default function Hero() {
  return (
    <section className="w-full px-[100px] py-[70px]">
      <div className="flex items-center justify-between gap-[206px]">
        {/* Left content */}
        <div className="flex flex-col gap-[35px] max-w-[531px]">
          <h1 className="text-[60px] font-medium leading-tight">
            Navigating the digital landscape
          </h1>
          <p className="text-xl leading-relaxed">
            Our digital marketing agency helps businesses grow and succeed online through a range of services including SEO, PPC, social media marketing, and content creation.
          </p>
          <div>
            <Button variant="primary">Book a consultation</Button>
          </div>
        </div>

        {/* Right illustration */}
        <div className="flex-shrink-0 w-[600px] h-[515px] relative">
          <svg width="600" height="515" viewBox="0 0 600 515" fill="none">
            {/* Simplified illustration placeholder */}
            <rect width="600" height="515" fill="#F3F3F3" rx="20" />
            <circle cx="300" cy="200" r="80" fill="#B9FF66" />
            <path d="M250 280 L350 280 L300 350 Z" fill="#191A23" />
            <circle cx="200" cy="350" r="20" fill="#B9FF66" />
            <circle cx="400" cy="350" r="20" fill="#B9FF66" />
          </svg>
        </div>
      </div>
    </section>
  );
}
