export default function Services() {
  const services = [
    {
      title: 'Search engine',
      subtitle: 'optimization',
      bg: 'bg-[#F3F3F3]',
      textColor: 'text-black',
      icon: '🔍'
    },
    {
      title: 'Pay-per-click',
      subtitle: 'advertising',
      bg: 'bg-[#B9FF66]',
      textColor: 'text-black',
      icon: '📢'
    },
    {
      title: 'Social Media',
      subtitle: 'Marketing',
      bg: 'bg-[#191A23]',
      textColor: 'text-white',
      icon: '📱'
    },
    {
      title: 'Email',
      subtitle: 'Marketing',
      bg: 'bg-[#F3F3F3]',
      textColor: 'text-black',
      icon: '✉️'
    },
    {
      title: 'Content',
      subtitle: 'Creation',
      bg: 'bg-[#B9FF66]',
      textColor: 'text-black',
      icon: '✏️'
    },
    {
      title: 'Analytics and',
      subtitle: 'Tracking',
      bg: 'bg-[#191A23]',
      textColor: 'text-white',
      icon: '📊'
    }
  ];

  return (
    <section className="w-full px-[100px] py-[70px]">
      {/* Section Header */}
      <div className="flex items-center gap-10 mb-[80px]">
        <div className="px-[7px] py-1 bg-[#B9FF66] rounded-[7px]">
          <h2 className="text-[40px] font-medium">Services</h2>
        </div>
        <p className="text-lg max-w-[580px]">
          At our digital marketing agency, we offer a range of services to help businesses grow and succeed online. These services include:
        </p>
      </div>

      {/* Service Cards Grid */}
      <div className="flex flex-col gap-10">
        {/* Row 1 */}
        <div className="flex gap-10">
          {services.slice(0, 2).map((service, index) => (
            <div
              key={index}
              className={`${service.bg} ${service.textColor} rounded-[45px] border border-[#191A23] shadow-[0_5px_0_0_#191A23] p-[50px] flex-1`}
            >
              <div className="flex flex-col gap-[93px]">
                <div>
                  <h3 className="text-[30px] font-medium bg-[#B9FF66] inline-block px-[7px] rounded-[7px] text-black mb-2">
                    {service.title}
                  </h3>
                  <h3 className="text-[30px] font-medium bg-[#B9FF66] inline-block px-[7px] rounded-[7px] text-black">
                    {service.subtitle}
                  </h3>
                </div>
                <div className="flex items-end justify-between">
                  <button className="flex items-center gap-4 group">
                    <span className={`text-xl ${service.textColor}`}>Learn more</span>
                    <svg
                      width="41"
                      height="41"
                      viewBox="0 0 41 41"
                      fill="none"
                      className="transition-transform group-hover:translate-x-1"
                    >
                      <circle cx="20.5" cy="20.5" r="20.5" fill={service.bg === 'bg-[#191A23]' ? '#B9FF66' : '#191A23'} />
                      <path d="M11.25 20.5H29.75M29.75 20.5L20.5 11.25M29.75 20.5L20.5 29.75" stroke="white" strokeWidth="2" />
                    </svg>
                  </button>
                  <div className="text-6xl">{service.icon}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Row 2 */}
        <div className="flex gap-10">
          {services.slice(2, 4).map((service, index) => (
            <div
              key={index}
              className={`${service.bg} ${service.textColor} rounded-[45px] border border-[#191A23] shadow-[0_5px_0_0_#191A23] p-[50px] flex-1`}
            >
              <div className="flex flex-col gap-[93px]">
                <div>
                  <h3 className="text-[30px] font-medium bg-[#B9FF66] inline-block px-[7px] rounded-[7px] text-black mb-2">
                    {service.title}
                  </h3>
                  <h3 className="text-[30px] font-medium bg-[#B9FF66] inline-block px-[7px] rounded-[7px] text-black">
                    {service.subtitle}
                  </h3>
                </div>
                <div className="flex items-end justify-between">
                  <button className="flex items-center gap-4 group">
                    <span className={`text-xl ${service.textColor}`}>Learn more</span>
                    <svg
                      width="41"
                      height="41"
                      viewBox="0 0 41 41"
                      fill="none"
                      className="transition-transform group-hover:translate-x-1"
                    >
                      <circle cx="20.5" cy="20.5" r="20.5" fill={service.bg === 'bg-[#191A23]' ? '#B9FF66' : '#191A23'} />
                      <path d="M11.25 20.5H29.75M29.75 20.5L20.5 11.25M29.75 20.5L20.5 29.75" stroke="white" strokeWidth="2" />
                    </svg>
                  </button>
                  <div className="text-6xl">{service.icon}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Row 3 */}
        <div className="flex gap-10">
          {services.slice(4, 6).map((service, index) => (
            <div
              key={index}
              className={`${service.bg} ${service.textColor} rounded-[45px] border border-[#191A23] shadow-[0_5px_0_0_#191A23] p-[50px] flex-1`}
            >
              <div className="flex flex-col gap-[93px]">
                <div>
                  <h3 className="text-[30px] font-medium bg-[#B9FF66] inline-block px-[7px] rounded-[7px] text-black mb-2">
                    {service.title}
                  </h3>
                  <h3 className="text-[30px] font-medium bg-[#B9FF66] inline-block px-[7px] rounded-[7px] text-black">
                    {service.subtitle}
                  </h3>
                </div>
                <div className="flex items-end justify-between">
                  <button className="flex items-center gap-4 group">
                    <span className={`text-xl ${service.textColor}`}>Learn more</span>
                    <svg
                      width="41"
                      height="41"
                      viewBox="0 0 41 41"
                      fill="none"
                      className="transition-transform group-hover:translate-x-1"
                    >
                      <circle cx="20.5" cy="20.5" r="20.5" fill={service.bg === 'bg-[#191A23]' ? '#B9FF66' : '#191A23'} />
                      <path d="M11.25 20.5H29.75M29.75 20.5L20.5 11.25M29.75 20.5L20.5 29.75" stroke="white" strokeWidth="2" />
                    </svg>
                  </button>
                  <div className="text-6xl">{service.icon}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
