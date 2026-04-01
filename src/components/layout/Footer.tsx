import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-primary-950 text-gray-400 py-16 px-6 border-t border-white/5">
      <div className="container">
        <div className="grid grid-4 gap-12 mb-16">
          <div>
            <Link href="/" className="text-2xl font-bold tracking-tight text-white mb-6 block">
              GENERAL<span className="text-primary-400">LOGISTICS</span>
            </Link>
            <p className="text-sm leading-relaxed text-gray-400 max-w-xs">
              Leading company in transport and logistics with global coverage, offering state-of-the-art supply chain solutions.
            </p>
          </div>
          
          <div>
            <h4 className="text-white text-base font-bold uppercase tracking-widest mb-8">Services</h4>
            <ul className="flex flex-col gap-4">
              <li><Link href="/services/air-freight" className="text-gray-300 hover:text-accent transition-colors font-medium">Air Freight</Link></li>
              <li><Link href="/services/ocean-freight" className="text-gray-300 hover:text-accent transition-colors font-medium">Ocean Freight</Link></li>
              <li><Link href="/services/inland-transport" className="text-gray-300 hover:text-accent transition-colors font-medium">Inland Transport</Link></li>
              <li><Link href="/services/customs-brokerage" className="text-gray-300 hover:text-accent transition-colors font-medium">Customs Brokerage</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white text-base font-bold uppercase tracking-widest mb-8">Solutions</h4>
            <ul className="flex flex-col gap-4">
              <li><Link href="/solutions/supply-chain" className="text-gray-300 hover:text-accent transition-colors font-medium">Supply Chain Solutions</Link></li>
              <li><Link href="/solutions/project" className="text-gray-300 hover:text-accent transition-colors font-medium">Project Solutions</Link></li>
              <li><Link href="/solutions/ecommerce" className="text-gray-300 hover:text-accent transition-colors font-medium">eCommerce Solutions</Link></li>
              <li><Link href="/solutions/cold-chain" className="text-gray-300 hover:text-accent transition-colors font-medium">Cold Chain Solutions</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white text-base font-bold uppercase tracking-widest mb-8">Company</h4>
            <ul className="flex flex-col gap-4">
              <li><Link href="/about" className="text-gray-300 hover:text-accent transition-colors font-medium">About Us</Link></li>
              <li><Link href="/cases" className="text-gray-300 hover:text-accent transition-colors font-medium">Case Studies</Link></li>
              <li><Link href="/news" className="text-gray-300 hover:text-accent transition-colors font-medium">News</Link></li>
              <li><Link href="/contact" className="text-gray-300 hover:text-accent transition-colors font-medium">Contact Us</Link></li>
            </ul>
          </div>
        </div>

        <div className="pt-10 border-t" style={{ borderColor: 'rgba(255, 255, 255, 0.05)' }}>
          <div className="flex flex-col md-flex-row justify-between items-center gap-6">
            <p className="text-xs font-medium text-gray-500 tracking-wider">
              &copy; {new Date().getFullYear()} GENERAL LOGISTICS GLOBAL REGISTRY. ALL RIGHTS RESERVED.
            </p>
            <div className="flex gap-8 text-xs font-bold tracking-widest text-gray-500 uppercase">
              <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
              <Link href="/terms" className="hover:text-white transition-colors">Terms of Use</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
