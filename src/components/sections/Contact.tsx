import { useState, FormEvent } from 'react';
import Button from '../ui/Button';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Handle form submission
  };

  return (
    <section className="w-full px-[100px] py-[70px]">
      {/* Section Header */}
      <div className="flex items-center gap-10 mb-[80px]">
        <div className="px-[7px] py-1 bg-[#B9FF66] rounded-[7px]">
          <h2 className="text-[40px] font-medium">Contact Us</h2>
        </div>
        <p className="text-lg max-w-[323px]">
          Connect with Us: Let's Discuss Your Digital Marketing Needs
        </p>
      </div>

      {/* Contact Form */}
      <div className="bg-[#F3F3F3] rounded-[45px] p-[60px] relative flex justify-between">
        <form onSubmit={handleSubmit} className="flex-1 max-w-[556px]">
          <div className="flex gap-[25px] mb-[25px]">
            <label className="flex items-center gap-[14px]">
              <input
                type="radio"
                name="inquiry"
                value="quote"
                className="w-[28px] h-[28px]"
                defaultChecked
              />
              <span className="text-lg">Say Hi</span>
            </label>
            <label className="flex items-center gap-[14px]">
              <input
                type="radio"
                name="inquiry"
                value="consultation"
                className="w-[28px] h-[28px]"
              />
              <span className="text-lg">Get a Quote</span>
            </label>
          </div>

          <div className="space-y-[25px]">
            <div>
              <label htmlFor="name" className="block text-base mb-[5px]">
                Name
              </label>
              <input
                type="text"
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Name"
                className="w-full px-[30px] py-[18px] border border-black rounded-[14px] text-lg focus:outline-none focus:ring-2 focus:ring-[#B9FF66]"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-base mb-[5px]">
                Email*
              </label>
              <input
                type="email"
                id="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="Email"
                className="w-full px-[30px] py-[18px] border border-black rounded-[14px] text-lg focus:outline-none focus:ring-2 focus:ring-[#B9FF66]"
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-base mb-[5px]">
                Message*
              </label>
              <textarea
                id="message"
                required
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Message"
                rows={6}
                className="w-full px-[30px] py-[18px] border border-black rounded-[14px] text-lg resize-none focus:outline-none focus:ring-2 focus:ring-[#B9FF66]"
              />
            </div>

            <Button type="submit" variant="primary" className="w-full">
              Send Message
            </Button>
          </div>
        </form>

        {/* Illustration */}
        <div className="relative w-[360px] h-[360px] ml-10">
          <svg width="360" height="360" viewBox="0 0 360 360" fill="none">
            <circle cx="180" cy="180" r="140" fill="#B9FF66" opacity="0.2" />
            <circle cx="180" cy="180" r="100" fill="#B9FF66" />
            <path d="M140 210 L220 210 L180 270 Z" fill="#191A23" />
            <circle cx="140" cy="290" r="15" fill="#191A23" />
            <circle cx="220" cy="290" r="15" fill="#191A23" />
          </svg>
        </div>
      </div>
    </section>
  );
}
