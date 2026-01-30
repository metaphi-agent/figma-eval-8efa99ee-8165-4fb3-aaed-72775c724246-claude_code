import { Button } from '../ui/Button';

export function Header() {
  const navItems = ['About us', 'Services', 'Use Cases', 'Pricing', 'Blog'];

  return (
    <header className="flex items-center justify-between px-[100px] py-[15px] w-full">
      <div className="py-2.5">
        <img src="./assets/logo.svg" alt="Positivus" className="h-9" />
      </div>
      <nav className="flex items-center gap-10">
        {navItems.map((item) => (
          <a
            key={item}
            href={`#${item.toLowerCase().replace(' ', '-')}`}
            className="text-xl leading-7 hover:underline transition-all"
          >
            {item}
          </a>
        ))}
        <Button variant="secondary">Request a quote</Button>
      </nav>
    </header>
  );
}
