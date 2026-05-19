import {
  Linkedin,
  Instagram,
  Twitter,
  MapPin,
  Phone,
  Mail,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-white font-['Montserrat']">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
          {/* Column 1: Logo & Contact Info */}
          <div className="space-y-8">
            <div className="flex items-center gap-3">
              <img
                src="/ComapanyLogo.png"
                alt="Insight Technology Logo"
                className="h-20 w-500"
              />
              {/* <div className="flex flex-col">
                <span className="text-lg font-bold text-[#1a2b4b]">Insight</span>
                <span className="text-lg font-bold text-[#1a2b4b]">Technology®</span>
              </div> */}
            </div>

            <div className="space-y-4">
              <h3 className="font-bold text-[#1a2b4b] text-xl mb-6">
                Contact info
              </h3>
              <div className="space-y-4 text-[15px] text-[#1a2b4b] font-medium">
                <div className="flex items-center gap-4">
                  <Phone size={18} className="text-[#1a2b4b] fill-current" />
                  <span>+92 333 0000111</span>
                </div>
                <div className="flex items-center gap-4">
                  <Mail size={18} className="text-[#1a2b4b] fill-current" />
                  <span>info@insightcorp.health</span>
                </div>
                <div className="flex items-start gap-4">
                  <MapPin
                    size={18}
                    className="text-[#1a2b4b] fill-current mt-0.5"
                  />
                  <span className="leading-relaxed">
                    burj-e-noor Center, Murree Rd,
                    <br />
                    Faizabad, Islamabad
                  </span>
                </div>
              </div>
            </div>

            {/* Social Icons */}
            <div className="flex gap-4">
              {[Linkedin, Instagram, Twitter].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-10 h-10 rounded-full border-2 border-[#1a2b4b] flex items-center justify-center text-[#1a2b4b] hover:bg-[#1a2b4b] hover:text-white transition-all"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Explore more */}
          <div>
            <h3 className="font-bold text-[#1a2b4b] mb-6 text-xl">
              Explore more
            </h3>
            <ul className="space-y-4">
              {[
                "Company",
                "Services",
                "Expertise",
                "Experience",
                "Insights",
                "Blogs",
                "Career",
              ].map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-[#1a2b4b] font-medium hover:text-[#ff5e5e] transition text-[15px]"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Services */}
          <div>
            <h3 className="font-bold text-[#1a2b4b] mb-6 text-xl">Services</h3>
            <ul className="space-y-4">
              {[
                "Software Development",
                "Product Management",
                "Quality Assurance",
                "Integration",
                "UI/Ux",
                "Mobile App development",
                "DevOps",
              ].map((service) => (
                <li key={service}>
                  <a
                    href="#"
                    className="text-[#1a2b4b] font-medium hover:text-[#ff5e5e] transition text-[15px]"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="bg-navy w-full py-4 mt-12">
          <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-300">
            <p>Copyright © 2022 Insightcorps - All Rights Reserved</p>
            <a
              href="#"
              className="hover:text-white transition uppercase tracking-wider"
            >
              Privacy Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
