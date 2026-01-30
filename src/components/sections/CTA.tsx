import Button from '../ui/Button';

export default function CTA() {
  return (
    <section className="w-full px-[100px] py-[70px]">
      <div className="bg-[#F3F3F3] rounded-[45px] p-[60px] relative overflow-hidden">
        <div className="flex items-center justify-between">
          {/* Left content */}
          <div className="max-w-[500px] z-10">
            <h2 className="text-[30px] font-medium mb-[26px]">
              Let's make things happen
            </h2>
            <p className="text-lg leading-relaxed mb-[26px]">
              Contact us today to learn more about how our digital marketing services can help your business grow and succeed online.
            </p>
            <Button variant="primary">Get your free proposal</Button>
          </div>

          {/* Right illustration */}
          <div className="relative w-[360px] h-[394px]">
            <svg width="360" height="394" viewBox="0 0 360 394" fill="none">
              <circle cx="180" cy="197" r="120" fill="#B9FF66" opacity="0.3" />
              <circle cx="180" cy="197" r="80" fill="#B9FF66" />
              <path d="M140 240 L220 240 L180 300 Z" fill="#191A23" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
