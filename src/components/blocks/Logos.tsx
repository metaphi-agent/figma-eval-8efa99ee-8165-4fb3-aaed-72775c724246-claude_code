export function Logos() {
  const logos = [
    { name: 'Amazon', src: './assets/logo-amazon.svg' },
    { name: 'Dribbble', src: './assets/logo-dribbble.svg' },
    { name: 'HubSpot', src: './assets/logo-hubspot.svg' },
    { name: 'Notion', src: './assets/logo-notion.svg' },
    { name: 'Netflix', src: './assets/logo-netflix.svg' },
    { name: 'Zoom', src: './assets/logo-zoom.svg' },
  ];

  return (
    <section className="flex items-center justify-between px-[100px] py-[70px]">
      {logos.map((logo) => (
        <img
          key={logo.name}
          src={logo.src}
          alt={logo.name}
          className="h-12 grayscale hover:grayscale-0 transition-all duration-300"
        />
      ))}
    </section>
  );
}
