import { FlaskConical, MapPin, Phone, Mail, Facebook, Linkedin, Twitter } from "lucide-react";
import { Link } from "wouter";

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-300 pt-16 pb-8 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 brand-gradient rounded flex items-center justify-center text-white">
                <FlaskConical className="w-5 h-5" />
              </div>
              <span className="font-display font-bold text-xl text-white">
                ChemCorp
              </span>
            </Link>
            <p className="text-sm leading-relaxed mb-6 text-slate-400">
              Trusted global supplier of premium grade chemicals for pharmaceutical, textile, food, and industrial applications. ISO 9001:2015 Certified.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-brand-orange transition-colors"><Linkedin className="w-5 h-5" /></a>
              <a href="#" className="hover:text-brand-orange transition-colors"><Twitter className="w-5 h-5" /></a>
              <a href="#" className="hover:text-brand-orange transition-colors"><Facebook className="w-5 h-5" /></a>
            </div>
          </div>

          <div>
            <h3 className="text-white font-display font-semibold mb-6">Products</h3>
            <ul className="space-y-3 text-sm">
              <li><Link href="/products" className="hover:text-brand-orange transition-colors">Pharma Grade</Link></li>
              <li><Link href="/products" className="hover:text-brand-orange transition-colors">Textile Auxiliaries</Link></li>
              <li><Link href="/products" className="hover:text-brand-orange transition-colors">Food Additives</Link></li>
              <li><Link href="/products" className="hover:text-brand-orange transition-colors">Industrial Solvents</Link></li>
              <li><Link href="/products" className="hover:text-brand-orange transition-colors">Water Treatment</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-display font-semibold mb-6">Quick Links</h3>
            <ul className="space-y-3 text-sm">
              <li><Link href="/industries" className="hover:text-brand-orange transition-colors">Industries</Link></li>
              <li><Link href="/quality" className="hover:text-brand-orange transition-colors">Quality Control</Link></li>
              <li><Link href="/quality" className="hover:text-brand-orange transition-colors">Certifications</Link></li>
              <li><Link href="/contact" className="hover:text-brand-orange transition-colors">Request MSDS / COA</Link></li>
              <li><a href="#" className="hover:text-brand-orange transition-colors">Privacy Policy</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-display font-semibold mb-6">Contact Us</h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-brand-orange shrink-0" />
                <span>123 Industrial Park Way,<br />Chemical District, NY 10012</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-brand-orange shrink-0" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-brand-orange shrink-0" />
                <span>sales@chemcorp.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
          <p>&copy; {new Date().getFullYear()} ChemCorp International. All rights reserved.</p>
          <p>Designed with precision for the chemical industry.</p>
        </div>
      </div>
    </footer>
  );
}
