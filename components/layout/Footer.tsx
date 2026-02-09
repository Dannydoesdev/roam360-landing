'use client';

import { Link } from "@heroui/react";
import { Logo } from "@/components/ui/Logo";

export function SiteFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white border-t border-gray-200 pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-12 mb-16">

          {/* Brand */}
          <div className="col-span-1 md:col-span-1">
            <Logo className="h-8 w-auto text-rvs-dark mb-6" />
            <p className="text-sm text-gray-500 leading-relaxed">
              Advanced tracking, AI road detection, and video telematics built for Australian industry.
            </p>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-gray-900 mb-4">Contact</h4>
            <ul className="space-y-3 text-sm text-gray-600">
              <li>
                <a href="mailto:info@rearvisionsystems.com.au" className="hover:text-rvs-green transition-colors">
                  info@rearvisionsystems.com.au
                </a>
              </li>
              <li>
                <a href="tel:+61294183244" className="hover:text-rvs-green transition-colors">
                  +61 2 9418 3244
                </a>
              </li>
              <li className="leading-relaxed">
                12/9-11 Chaplin Dr,<br />
                Lane Cove West NSW 2066
              </li>
            </ul>
          </div>

          {/* Sitemap */}
          <div>
            <h4 className="font-semibold text-gray-900 mb-4">Company</h4>
            <ul className="space-y-3 text-sm text-gray-600">
              <li><Link href="/" className="text-foreground hover:text-rvs-green">Home</Link></li>
              <li><Link href="/about" className="text-foreground hover:text-rvs-green">About</Link></li>
              <li><Link href="/contact" className="text-foreground hover:text-rvs-green">Contact</Link></li>
            </ul>
          </div>

          {/* Legal / Extra */}
          <div>
            <h4 className="font-semibold text-gray-900 mb-4">Products</h4>
            <ul className="space-y-3 text-sm text-gray-600">
              <li><Link href="/features/gps-tracking" className="text-foreground hover:text-rvs-green">GPS Tracking</Link></li>
              <li><Link href="/features/video-playback" className="text-foreground hover:text-rvs-green">Video Playback</Link></li>
              <li><Link href="/features/waste-cleansing" className="text-foreground hover:text-rvs-green">Waste Solutions</Link></li>
            </ul>
          </div>

        </div>

        <div className="border-t border-gray-100 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500">
          <p>© {currentYear} by ROAM360.</p>
          <div className="flex gap-4">
            <span>Privacy Policy</span>
            <span>Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
}