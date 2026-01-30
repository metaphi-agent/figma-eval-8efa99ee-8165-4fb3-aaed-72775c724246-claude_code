import { Button } from '../ui/Button';

export function Hero() {
  return (
    <section className="flex items-center justify-between px-[100px] pt-[70px] pb-[70px] gap-[206px]">
      <div className="flex flex-col gap-[35px] max-w-[531px]">
        <h1 className="text-[60px] font-medium leading-[77px]">
          Navigating the digital landscape for success
        </h1>
        <p className="text-xl leading-7">
          Our digital marketing agency helps businesses grow and succeed online through a range of services including SEO, PPC, social media marketing, and content creation.
        </p>
        <Button>Book a consultation</Button>
      </div>
      <div className="flex-shrink-0">
        <img
          src="./assets/images/hero-illustration.png"
          alt="Digital Marketing Illustration"
          className="w-[600px] h-auto"
        />
      </div>
    </section>
  );
}
