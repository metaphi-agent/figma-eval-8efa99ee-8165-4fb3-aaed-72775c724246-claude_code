export function Footer() {
  const navItems = ['About us', 'Services', 'Use Cases', 'Pricing', 'Blog'];

  const socialLinks = [
    {
      name: 'LinkedIn',
      icon: (
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0.46875 5.66602H3.69792V16.5316H0.46875V5.66602Z" fill="currentColor"/>
          <path d="M13.3156 5.66602C11.1969 5.66602 10.4771 7.00456 10.1563 7.62435V5.66602H6.92708V16.5316H10.1563V10.6191C10.1563 9.23227 10.9637 8.31706 12.0573 8.31706C13.15 8.31706 13.7708 9.15456 13.7708 10.6191V16.5316H17V10.1399C17 6.86748 15.4344 5.66602 13.3156 5.66602Z" fill="currentColor"/>
          <path d="M2.08333 4.02018C3.15 4.02018 4.01562 3.15456 4.01562 2.08789C4.01562 1.02122 3.15 0.155601 2.08333 0.155601C1.01667 0.155601 0.151039 1.02122 0.151039 2.08789C0.151039 3.15456 1.01667 4.02018 2.08333 4.02018Z" fill="currentColor"/>
        </svg>
      ),
    },
    {
      name: 'Facebook',
      icon: (
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M18 9C18 4.02943 13.9706 0 9 0C4.02943 0 0 4.02943 0 9C0 13.4921 3.29115 17.2155 7.59375 17.8907V11.6016H5.30859V9H7.59375V7.01719C7.59375 4.76156 8.93742 3.51562 10.9932 3.51562C11.9776 3.51562 13.0078 3.69141 13.0078 3.69141V5.90625H11.873C10.755 5.90625 10.4062 6.60006 10.4062 7.3125V9H12.9023L12.5033 11.6016H10.4062V17.8907C14.7088 17.2155 18 13.4921 18 9Z" fill="currentColor"/>
        </svg>
      ),
    },
    {
      name: 'Twitter',
      icon: (
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M14.1761 0.84375H16.9362L10.9061 7.75348L18 17.1562H12.4456L8.0951 11.4544L3.11723 17.1562H0.355432L6.80517 9.76348L0 0.84375H5.69545L9.6279 6.05625L14.1761 0.84375ZM13.2073 15.4687H14.7368L4.86 2.41406H3.2175L13.2073 15.4687Z" fill="currentColor"/>
        </svg>
      ),
    },
  ];

  const contactInfo = [
    { label: 'Email:', value: 'info@positivus.com' },
    { label: 'Phone:', value: '555-567-8901' },
    { label: 'Address:', value: '1234 Main St\nMoonstone City, Stardust State 12345' },
  ];

  return (
    <footer className="px-[100px]">
      <div className="bg-dark rounded-t-[45px] px-[60px] py-[55px]">
        <div className="flex items-start justify-between mb-[66px]">
          <img src="./assets/logo.svg" alt="Positivus" className="h-7 brightness-0 invert" />
          <nav className="flex items-center gap-10">
            {navItems.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase().replace(' ', '-')}`}
                className="text-lg text-white underline hover:text-green transition-colors"
              >
                {item}
              </a>
            ))}
          </nav>
          <div className="flex gap-5">
            {socialLinks.map((link) => (
              <a
                key={link.name}
                href="#"
                className="w-[30px] h-[30px] rounded-full bg-white flex items-center justify-center text-dark hover:bg-green transition-colors"
                aria-label={link.name}
              >
                {link.icon}
              </a>
            ))}
          </div>
        </div>

        <div className="flex items-start gap-[154px] mb-[50px]">
          <div className="flex flex-col gap-5">
            <span className="bg-green text-dark px-2 rounded-[7px] text-xl font-medium w-fit">Contact us:</span>
            {contactInfo.map((info) => (
              <p key={info.label} className="text-lg text-white whitespace-pre-line">
                {info.label} {info.value}
              </p>
            ))}
          </div>

          <div className="flex-1 bg-[#292A32] rounded-[14px] p-[58px] flex items-center gap-5">
            <input
              type="email"
              placeholder="Email"
              className="flex-1 bg-transparent border border-white rounded-[14px] px-[35px] py-[22px] text-lg text-white placeholder:text-white/50 focus:outline-none focus:border-green"
            />
            <button className="bg-green text-dark px-[35px] py-[22px] rounded-[14px] text-xl font-normal hover:bg-white transition-colors">
              Subscribe to news
            </button>
          </div>
        </div>

        <div className="h-px bg-white mb-[50px]" />

        <div className="flex items-center gap-10">
          <p className="text-lg text-white">© 2023 Positivus. All Rights Reserved.</p>
          <a href="#" className="text-lg text-white underline hover:text-green transition-colors">
            Privacy Policy
          </a>
        </div>
      </div>
    </footer>
  );
}
