import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Mail, Phone, MapPin } from "lucide-react";
import { footerData } from "@/lib/data/home";

export default function Footer() {
  return (
    <footer className="bg-[#0B1736] text-[#f8f9fa] pt-16 pb-12 border-t border-[#193B9D]/40">
      <div className="tt-container">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-white/10">
          {/* Brand & Tagline */}
          <div className="md:col-span-5 space-y-5">
            <Link href="/" className="inline-block group">
              <div className="relative h-12 w-52">
                <Image
                  src={footerData.logoUrl}
                  alt="Toe Tripper Logo"
                  fill
                  className="object-contain object-left brightness-0 invert"
                />
              </div>
            </Link>

            <p className="text-[#a0aec0] text-sm leading-relaxed max-w-md">
              {footerData.tagline}
            </p>

            <div className="space-y-2 text-xs text-[#d0deff] pt-2">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#F4A300]" />
                <a
                  href={`mailto:${footerData.contactInfo.email}`}
                  className="hover:text-[#F4A300] transition-colors"
                >
                  {footerData.contactInfo.email}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#F4A300]" />
                <a
                  href={`tel:${footerData.contactInfo.phone.replace(/[^+\d]/g, "")}`}
                  className="hover:text-[#F4A300] transition-colors font-medium"
                >
                  {footerData.contactInfo.phone}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#F4A300]" />
                <span>{footerData.contactInfo.address}</span>
              </div>
            </div>
          </div>

          {/* Services Links */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-[#F4A300]">
              Services
            </h4>
            <ul className="space-y-2.5">
              {footerData.services?.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-[#a0aec0] hover:text-white transition-colors text-sm font-medium inline-flex items-center gap-1 group"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 text-[#F4A300]" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-2 space-y-4">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-[#F4A300]">
              Explore
            </h4>
            <ul className="space-y-2.5">
              {footerData.navigation.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-[#a0aec0] hover:text-white transition-colors text-sm font-medium inline-flex items-center gap-1 group"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 text-[#F4A300]" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Links */}
          <div className="md:col-span-2 space-y-4">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-[#F4A300]">
              Legal & Policy
            </h4>
            <ul className="space-y-2.5">
              {footerData.legal.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-[#a0aec0] hover:text-white transition-colors text-sm font-medium"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#a0aec0]">
          <p>{footerData.copyright}</p>
          <div className="flex items-center gap-6">
            <span className="text-[#F4A300] font-semibold">Corporate MICE Specialist</span>
            <span>·</span>
            <span>Experiential Travel India</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
