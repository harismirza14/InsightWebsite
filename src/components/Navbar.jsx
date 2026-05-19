import { useState } from "react";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const links = [
    "Company",
    "Services",
    "Expertise",
    "Experience",
    "Insights",
    "Career",
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-24">
          {/* Logo */}
          <div className="flex items-center flex-shrink-0">
            <img
              src="/ComapanyLogo.png"
              alt="Insight Technology Logo"
              className="h-16 w-auto"
            />
          </div>

          {/* Desktop Links - Added text-base and font-medium for better visibility */}
          <div className="hidden md:flex items-center gap-8">
            {links.map((link) => (
              <a
                key={link}
                href="#"
                className="text-[#192a55] hover:text-coral font-medium text-base transition-colors"
              >
                {link}
              </a>
            ))}
          </div>

          {/* CTA Button - Increased padding for larger button size */}
          <div className="hidden md:block">
            <button className="bg-[#192a55] text-white px-8 py-3 rounded-xl font-bold hover:bg-[#192a55]/90 transition-all shadow-md">
              Book a Call
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
