import Link from 'next/link';

export default function Header() {
  return (
    <header className="bg-primary text-white sticky top-0 z-50 shadow-md">
      <div className="container">
        <div className="flex items-center justify-between" style={{ height: 'var(--header-height)' }}>
          <div className="flex items-center gap-8">
            <Link href="/" className="text-2xl font-bold tracking-tight">
              GENERAL<span className="text-primary-400">LOGISTICS</span>
            </Link>
            
            <nav className="hidden md-flex items-center gap-6">
              <Link href="/services" className="text-sm font-medium hover:text-primary-300 transition-colors">
                Logistics Services
              </Link>
              <Link href="/solutions" className="text-sm font-medium hover:text-primary-300 transition-colors">
                Logistics Solutions
              </Link>
              <Link href="/industries" className="text-sm font-medium hover:text-primary-300 transition-colors">
                Key Industries
              </Link>
              <Link href="/about" className="text-sm font-medium hover:text-primary-300 transition-colors">
                About Us
              </Link>
            </nav>
          </div>

          <div className="flex items-center gap-4">
            <Link href="/tracking" className="btn btn-outline text-white border-white hover:bg-white hover:text-primary">
              Track Order
            </Link>
            <Link href="/contact" className="btn btn-accent hidden md-flex">
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
