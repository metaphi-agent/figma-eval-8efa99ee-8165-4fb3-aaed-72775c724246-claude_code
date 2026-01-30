import { useState } from 'react';
import { SectionHeading } from '../ui/SectionHeading';
import { Button } from '../ui/Button';

export function Contact() {
  const [contactType, setContactType] = useState<'say-hi' | 'quote'>('say-hi');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  return (
    <section className="py-[70px]">
      <SectionHeading
        title="Contact Us"
        description="Connect with Us: Let's Discuss Your Digital Marketing Needs"
      />
      <div className="px-[100px] mt-10">
        <div className="relative bg-grey rounded-[45px] p-[60px] pb-[80px] overflow-hidden">
          <div className="flex gap-10 mb-10">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="contactType"
                checked={contactType === 'say-hi'}
                onChange={() => setContactType('say-hi')}
                className="sr-only peer"
              />
              <span className="w-7 h-7 rounded-full border-2 border-dark flex items-center justify-center peer-checked:bg-green">
                {contactType === 'say-hi' && <span className="w-3 h-3 rounded-full bg-dark" />}
              </span>
              <span className="text-lg leading-[23px]">Say Hi</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="contactType"
                checked={contactType === 'quote'}
                onChange={() => setContactType('quote')}
                className="sr-only peer"
              />
              <span className="w-7 h-7 rounded-full border-2 border-dark flex items-center justify-center peer-checked:bg-green">
                {contactType === 'quote' && <span className="w-3 h-3 rounded-full bg-dark" />}
              </span>
              <span className="text-lg leading-[23px]">Get a Quote</span>
            </label>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-[25px] max-w-[556px]">
            <div>
              <label className="block text-sm mb-1">Name</label>
              <input
                type="text"
                placeholder="Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-[30px] py-[18px] rounded-[14px] border border-dark bg-white text-lg placeholder:text-dark/50 focus:outline-none focus:ring-2 focus:ring-green"
              />
            </div>
            <div>
              <label className="block text-sm mb-1">Email*</label>
              <input
                type="email"
                placeholder="Email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
                className="w-full px-[30px] py-[18px] rounded-[14px] border border-dark bg-white text-lg placeholder:text-dark/50 focus:outline-none focus:ring-2 focus:ring-green"
              />
            </div>
            <div>
              <label className="block text-sm mb-1">Message*</label>
              <textarea
                placeholder="Message"
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                required
                rows={5}
                className="w-full px-[30px] py-[18px] rounded-[14px] border border-dark bg-white text-lg placeholder:text-dark/50 focus:outline-none focus:ring-2 focus:ring-green resize-none"
              />
            </div>
            <Button type="submit" className="w-full">
              Send Message
            </Button>
          </form>

          <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-[30%]">
            <img
              src="./assets/images/contact-illustration.png"
              alt="Contact Illustration"
              className="w-[692px] h-auto"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
