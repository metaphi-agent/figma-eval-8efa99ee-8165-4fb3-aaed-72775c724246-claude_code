export default function Logos() {
  const companies = [
    { name: 'Amazon', width: 124 },
    { name: 'Dribbble', width: 126 },
    { name: 'HubSpot', width: 129 },
    { name: 'Notion', width: 146 },
    { name: 'NETFLIX', width: 125 },
    { name: 'Zoom', width: 111 }
  ];

  return (
    <section className="w-full px-[100px]">
      <div className="flex items-center justify-between h-[48px]">
        {companies.map((company) => (
          <div
            key={company.name}
            className="grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition-all duration-200"
            style={{ width: `${company.width}px` }}
          >
            <div className="flex items-center justify-center h-[48px] text-2xl font-bold text-gray-700">
              {company.name}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
