import Link from 'next/link';

export function Footer() {
  return (
    <footer className="border-t bg-ink text-cream py-12 md:py-16 mt-auto">
      <div className="container max-w-screen-2xl mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <h3 className="font-heading font-bold text-lg mb-4 text-white">METRO <span className="text-primary">MANAGEMENT</span></h3>
            <p className="text-cream/80 text-sm max-w-sm">
              Licensed, bonded condo management with a technology-run back office and full transparency. Built for townhouse and boutique communities in the GTA.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-white">Company</h4>
            <ul className="space-y-2 text-sm text-cream/80">
              <li><Link href="/townhouse-management" className="hover:text-primary transition-colors">Townhouse Management</Link></li>
              <li><Link href="/services" className="hover:text-primary transition-colors">Services</Link></li>
              <li><Link href="/technology" className="hover:text-primary transition-colors">Technology</Link></li>
              <li><Link href="/pricing" className="hover:text-primary transition-colors">Pricing</Link></li>
              <li><Link href="/about" className="hover:text-primary transition-colors">About</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-white">Contact</h4>
            <ul className="space-y-2 text-sm text-cream/80">
              <li>3A-5456 Tomken Rd</li>
              <li>Mississauga, ON L4W 2Z5</li>
              <li><a href="tel:+16478362737" className="hover:text-primary transition-colors">(647) 836-2737</a></li>
              <li><a href="mailto:info@metromanagement.ca" className="hover:text-primary transition-colors">info@metromanagement.ca</a></li>
            </ul>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-cream/10 flex flex-col md:flex-row justify-between items-center text-xs text-cream/60">
          <p>© {new Date().getFullYear()} Metro Management. Serving Mississauga, Brampton, Etobicoke, Oakville, and the GTA.</p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <span>CMRAO Licence #[VERIFY]</span>
            <span>·</span>
            <span>Fidelity bonded [VERIFY]</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
