import Button from '../ui/Button';

export default function Navigation() {
  const menuItems = ['About us', 'Services', 'Use Cases', 'Pricing', 'Blog'];

  return (
    <nav className="w-full px-[100px] py-[10px]">
      <div className="flex items-center justify-between h-[68px]">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
            <circle cx="18" cy="18" r="18" fill="#B9FF66" />
          </svg>
          <span className="text-2xl font-bold">Positivus</span>
        </div>

        {/* Menu Items */}
        <div className="flex items-center gap-10">
          {menuItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase().replace(' ', '-')}`}
              className="text-lg hover:text-gray-600 transition-colors"
            >
              {item}
            </a>
          ))}
          <Button variant="secondary">Request a quote</Button>
        </div>
      </div>
    </nav>
  );
}
