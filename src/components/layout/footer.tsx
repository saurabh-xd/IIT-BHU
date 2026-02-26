import Link from "next/link";
import {
  GraduationCap,
  Mail,
  Phone,
  MapPin,
  Facebook,
  Twitter,
  Linkedin,
  Instagram,
} from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-12 border-t border-slate-200 bg-white pt-12 pb-8 md:mt-24 md:pt-16">
      <div className="mx-auto max-w-7xl px-6 lg:px-0">
        
       
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 md:gap-12">
          
          <div className="flex flex-col gap-4">
            <Link
              href="/"
              className="flex items-center gap-2 font-bold text-xl tracking-tight text-blue-900"
            >
              <GraduationCap className="h-6 w-6 text-blue-600 shrink-0" />
              <span>IIT BHU</span>
            </Link>
            <p className="text-sm text-slate-600 leading-relaxed max-w-xs sm:max-w-none">
              Empowering the next generation of innovators and leaders through
              world-class technical education and cutting-edge research.
            </p>

            <div className="flex gap-5 mt-2">
              <Link href="#" aria-label="Facebook" className="text-slate-400 hover:text-blue-600 transition-colors">
                <Facebook className="h-5 w-5" />
              </Link>
              <Link href="#" aria-label="Twitter" className="text-slate-400 hover:text-blue-400 transition-colors">
                <Twitter className="h-5 w-5" />
              </Link>
              <Link href="#" aria-label="LinkedIn" className="text-slate-400 hover:text-blue-700 transition-colors">
                <Linkedin className="h-5 w-5" />
              </Link>
              <Link href="#" aria-label="Instagram" className="text-slate-400 hover:text-pink-600 transition-colors">
                <Instagram className="h-5 w-5" />
              </Link>
            </div>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-slate-900">
              Quick Links
            </h3>
            <ul className="flex flex-col gap-2 text-sm text-slate-600">
             
              <li><Link href="#about" className="block py-1 hover:text-blue-600 transition-colors">About the Institute</Link></li>
              <li><Link href="#courses" className="block py-1 hover:text-blue-600 transition-colors">Academic Programs</Link></li>
              <li><Link href="#fees" className="block py-1 hover:text-blue-600 transition-colors">Fee Structure</Link></li>
              <li><Link href="#placements" className="block py-1 hover:text-blue-600 transition-colors">Placement Statistics</Link></li>
              <li><Link href="#gallery" className="block py-1 hover:text-blue-600 transition-colors">Campus Gallery</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-slate-900">
              Resources
            </h3>
            <ul className="flex flex-col gap-2 text-sm text-slate-600">
              <li><Link href="#" className="block py-1 hover:text-blue-600 transition-colors">Admissions {currentYear}</Link></li>
              <li><Link href="#" className="block py-1 hover:text-blue-600 transition-colors">Download Brochure</Link></li>
              <li><Link href="#" className="block py-1 hover:text-blue-600 transition-colors">NIRF Data & Reports</Link></li>
              <li><Link href="#" className="block py-1 hover:text-blue-600 transition-colors">Alumni Network</Link></li>
              <li><Link href="#" className="block py-1 hover:text-blue-600 transition-colors">Careers & Faculty</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-slate-900">
              Contact Us
            </h3>
           
            <ul className="flex flex-col gap-4 text-sm text-slate-600">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-blue-600 shrink-0 mt-0.5" />
                <span className="leading-relaxed">
                  IIT BHU, Main Road, Varanasi, Uttar Pradesh, India - 221005
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-blue-600 shrink-0" />
                <span>+91 542 123 4567</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-blue-600 shrink-0" />
                <span className="break-all">admissions@iitbhu.ac.in</span>
              </li>
            </ul>
          </div>
        </div>

   
        <div className="mt-12 flex flex-col items-center justify-between border-t border-slate-100 pt-8 text-center sm:flex-row sm:text-left md:mt-16 gap-4">
          <p className="text-sm text-slate-500">
            © {currentYear} IIT BHU. <br className="sm:hidden" /> All rights reserved.
          </p>
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm font-medium text-slate-500">
            <Link href="#" className="hover:text-slate-900 transition-colors">
              Privacy Policy
            </Link>
            <Link href="#" className="hover:text-slate-900 transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
        
      </div>
    </footer>
  );
}