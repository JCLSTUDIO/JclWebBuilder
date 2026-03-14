import Link from "next/link";
import { Twitter, Dribbble, Linkedin, Instagram, Mail, Phone } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black text-white">
      <div className="section-padding py-16">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            {/* Brand */}
            <div className="md:col-span-1">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-yellow-400 to-yellow-600 
                              rounded-xl flex items-center justify-center">
                  <span className="text-black font-bold text-lg">JWB</span>
                </div>
                <span className="font-bold text-xl">JclWebbuilder</span>
              </div>
              <p className="text-gray-400 mb-6">
                Building digital experiences that drive growth and innovation.
              </p>
              <div className="flex gap-4">
                {[Twitter, Instagram, Linkedin, Dribbble].map((Icon, index) => (
                  <a
                    key={index}
                    href="#"
                    className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center
                             hover:bg-yellow-500 hover:text-black transition-all duration-300"
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>

            {/* Services */}
            <div>
              <h4 className="font-bold text-lg mb-4 text-yellow-400">Services</h4>
              <ul className="space-y-3">
                {["Website Design", "E-commerce", "Mobile Apps", "Custom Builds"].map((item) => (
                  <li key={item}>
                    <Link href="/pricing" className="text-gray-400 hover:text-white transition-colors">
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company */}
            <div>
              <h4 className="font-bold text-lg mb-4 text-yellow-400">Company</h4>
              <ul className="space-y-3">
                {["Portfolio", "Pricing", "Support", "About Us"].map((item) => (
                  <li key={item}>
                    <Link href="#" className="text-gray-400 hover:text-white transition-colors">
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="font-bold text-lg mb-4 text-yellow-400">Get in touch</h4>
              <ul className="space-y-3">
                <li>
                  <a
                    href="mailto:joshcameraline@gmail.com"
                    className="text-gray-400 hover:text-white transition-colors flex items-center gap-2"
                  >
                    <Mail className="w-4 h-4" />
                    joshcameraline@gmail.com
                  </a>
                </li>
                <li>
                  <a
                    href="tel:+23470480618961"
                    className="text-gray-400 hover:text-white transition-colors flex items-center gap-2"
                  >
                    <Phone className="w-4 h-4" />
                    +234 704 806 18961
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-gray-800 flex flex-col md:flex-row 
                        items-center justify-between gap-4">
            <p className="text-gray-500 text-sm">
              © {currentYear} JclWebbuilder — All rights reserved
            </p>
            <div className="flex gap-6 text-sm text-gray-500">
              <Link href="#" className="hover:text-white transition-colors">Privacy</Link>
              <Link href="#" className="hover:text-white transition-colors">Terms</Link>
              <Link href="#" className="hover:text-white transition-colors">Support</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
