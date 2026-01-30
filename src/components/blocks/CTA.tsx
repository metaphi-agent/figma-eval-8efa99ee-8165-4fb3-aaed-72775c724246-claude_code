import { Button } from '../ui/Button';

export function CTA() {
  return (
    <section className="px-[100px] py-[35px]">
      <div className="relative bg-grey rounded-[45px] p-[60px] flex items-center overflow-hidden">
        <div className="flex flex-col gap-[26px] max-w-[500px] z-10">
          <h3 className="text-[30px] font-medium leading-[38px]">
            Let's make things happen
          </h3>
          <p className="text-lg leading-[23px]">
            Contact us today to learn more about how our digital marketing services can help your business grow and succeed online.
          </p>
          <Button className="w-fit">Get your free proposal</Button>
        </div>
        <div className="absolute right-[60px] top-1/2 -translate-y-1/2">
          <img
            src="./assets/images/cta-illustration.png"
            alt="CTA Illustration"
            className="w-[359px] h-auto"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}
