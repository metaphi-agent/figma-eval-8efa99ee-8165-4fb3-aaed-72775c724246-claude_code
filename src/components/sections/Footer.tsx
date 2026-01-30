import Button from '../ui/Button';

export default function Footer() {
  const navigation = {
    aboutUs: ['About us', 'Services', 'Use Cases', 'Pricing', 'Blog'],
    socials: ['LinkedIn', 'Facebook', 'Twitter']
  };

  return (
    <footer className="w-full px-[100px] pt-[55px] pb-[50px]">
      <div className="bg-[#191A23] rounded-t-[45px] p-[60px]">
        {/* Top section */}
        <div className="flex items-start justify-between mb-[50px]">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
              <circle cx="18" cy="18" r="18" fill="#B9FF66" />
            </svg>
            <span className="text-white text-2xl font-bold">Positivus</span>
          </div>

          {/* Navigation */}
          <nav className="flex gap-10">
            {navigation.aboutUs.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase().replace(' ', '-')}`}
                className="text-white text-lg hover:text-[#B9FF66] transition-colors underline"
              >
                {item}
              </a>
            ))}
          </nav>

          {/* Social Icons */}
          <div className="flex gap-5">
            {navigation.socials.map((social) => (
              <a
                key={social}
                href="#"
                className="w-[30px] h-[30px] rounded-full bg-white flex items-center justify-center hover:bg-[#B9FF66] transition-colors"
              >
                <span className="text-xs font-bold">{social[0]}</span>
              </a>
            ))}
          </div>
        </div>

        {/* Contact Info */}
        <div className="flex gap-10 mb-[50px]">
          <div>
            <p className="text-[#B9FF66] text-lg font-medium mb-[27px]">Contact us:</p>
            <div className="text-white space-y-5">
              <p className="text-lg">Email: info@positivus.com</p>
              <p className="text-lg">Phone: 555-567-8901</p>
              <p className="text-lg">
                Address: 1234 Main St<br />
                Moonstone City, Stardust State 12345
              </p>
            </div>
          </div>

          {/* Newsletter */}
          <div className="ml-auto bg-[#292A32] rounded-[14px] px-[40px] py-[58px] min-w-[634px]">
            <form className="flex gap-5">
              <input
                type="email"
                placeholder="Email"
                className="flex-1 px-[35px] py-5 bg-[#191A23] border border-white rounded-[14px] text-white placeholder-white text-lg focus:outline-none focus:ring-2 focus:ring-[#B9FF66]"
              />
              <Button variant="primary" className="bg-[#B9FF66] text-black hover:bg-[#a8ee55]">
                Subscribe to news
              </Button>
            </form>
          </div>
        </div>

        {/* Bottom section */}
        <div className="pt-[50px] border-t border-white flex items-center justify-between">
          <p className="text-white text-lg">© 2023 Positivus. All Rights Reserved.</p>
          <a href="#" className="text-white text-lg hover:text-[#B9FF66] transition-colors underline">
            Privacy Policy
          </a>
        </div>
      </div>
    </footer>
  );
}
