'use client';

import React, { useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import {
  Dropdown,
  Label,
  cn
} from "@heroui/react";
import { ChevronDown, Menu, X } from "lucide-react";
import { Logo } from "@/components/ui/Logo";

export function SiteNavbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const isActive = (path: string) => pathname === path;
  const isParentActive = (slugs: string[]) => slugs.some(slug => pathname.includes(slug));

  const featureSlugs = ['gps-tracking', 'video-playback', 'device-events', 'reporting', 'ai-road-defect-mapping'];
  const industrySlugs = ['waste-cleansing', 'materials-handling', 'light-vehicle-fleets'];

  const navLinkBase = "text-sm font-medium transition-colors cursor-pointer";
  const activeLink = "text-rvs-green";
  const inactiveLink = "text-gray-600 hover:text-rvs-green";

  const triggerClasses = (active: boolean) => cn(
    "outline-none bg-transparent p-0 text-sm font-medium transition-colors min-w-0 h-auto flex items-center gap-1 cursor-pointer data-[hover=true]:opacity-80",
    active ? "text-rvs-blue" : "text-gray-600 hover:text-rvs-green"
  );

  const dropdownItemClasses = cn(
    "text-gray-600",
    "data-[hover=true]:text-rvs-blue",
    "data-[hover=true]:bg-blue-50",
    "transition-colors"
  );

  // Navigation Handler for Dropdowns
  const handleNav = (key: React.Key) => {
    router.push(key as string);
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white/95 backdrop-blur-sm">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">

        {/* Logo */}
        <Link href="/" className="flex items-center">
          <Logo className="h-8 w-auto text-rvs-dark" />
        </Link>

        <div className="hidden lg:flex items-center gap-8">

          <Link href="/" className={cn(navLinkBase, isActive("/") ? activeLink : inactiveLink)}>
            Home
          </Link>

          {/* Product Features Dropdown */}
          <Dropdown>
            {/* Note - The Trigger IS the button - style directly */}
            <Dropdown.Trigger className={triggerClasses(isParentActive(featureSlugs))}>
              <span className="flex items-center gap-1">
                Product Features
                <ChevronDown size={14} />
              </span>
            </Dropdown.Trigger>

            {/* The Popover Wrapper */}
            <Dropdown.Popover>
              <Dropdown.Menu
                aria-label="Product Features"
                className="w-85"
                onAction={handleNav}
              >
                <Dropdown.Item id="/features/gps-tracking" textValue="GPS Tracking" className={dropdownItemClasses}>
                  <Label>GPS Tracking</Label>
                </Dropdown.Item>
                <Dropdown.Item id="/features/video-playback" textValue="Video Playback" className={dropdownItemClasses}>
                  <Label>Video Playback</Label>
                </Dropdown.Item>
                <Dropdown.Item id="/features/device-events" textValue="Device Events" className={dropdownItemClasses}>
                  <Label>Device Events</Label>
                </Dropdown.Item>
                <Dropdown.Item id="/features/reporting" textValue="Reporting" className={dropdownItemClasses}>
                  <Label>Reporting</Label>
                </Dropdown.Item>
                <Dropdown.Item id="/features/ai-road-defect-mapping" textValue="AI Road Defect Mapping" className={dropdownItemClasses}>
                  <Label>AI Road Defect Mapping</Label>
                </Dropdown.Item>
              </Dropdown.Menu>
            </Dropdown.Popover>
          </Dropdown>

          {/* Industry Solutions Dropdown */}
          <Dropdown>
            <Dropdown.Trigger className={triggerClasses(isParentActive(industrySlugs))}>
              <span className="flex items-center gap-1">
                Industry Solutions
                <ChevronDown size={14} />
              </span>
            </Dropdown.Trigger>

            <Dropdown.Popover>
              <Dropdown.Menu
                aria-label="Industry Solutions"
                className="w-85"
                onAction={handleNav}
              >
                <Dropdown.Item id="/features/waste-cleansing" textValue="Waste & Cleansing" className={dropdownItemClasses}>
                  <Label>Waste & Cleansing</Label>
                </Dropdown.Item>
                <Dropdown.Item id="/features/materials-handling" textValue="Materials Handling" className={dropdownItemClasses}>
                  <Label>Materials Handling</Label>
                </Dropdown.Item>
                <Dropdown.Item id="/features/light-vehicle-fleets" textValue="Light Vehicle Fleets" className={dropdownItemClasses}>
                  <Label>Light Vehicle Fleets</Label>
                </Dropdown.Item>
              </Dropdown.Menu>
            </Dropdown.Popover>
          </Dropdown>

          {/* About */}
          <Link href="/about" className={cn(navLinkBase, isActive("/about") ? activeLink : inactiveLink)}>
            About
          </Link>

          {/* Contact */}
          <Link href="/contact" className={cn(navLinkBase, isActive("/contact") ? activeLink : inactiveLink)}>
            Contact
          </Link>
        </div>

        {/* Mobile Menu */}
        <button
          className="lg:hidden text-gray-600 hover:text-rvs-green p-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {isMobileMenuOpen && (
        <div className="lg:hidden absolute top-16 left-0 w-full bg-white border-b border-gray-200 shadow-xl py-4 flex flex-col px-4 gap-4 animate-in slide-in-from-top-5 h-[calc(100vh-64px)] overflow-y-auto">
          <Link href="/" className="text-lg font-medium py-2 border-b border-gray-100" onClick={() => setIsMobileMenuOpen(false)}>
            Home
          </Link>

          <div className="py-2 border-b border-gray-100">
            <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2 block">Product Features</span>
            <div className="flex flex-col gap-3 pl-2">
              <Link href="/features/gps-tracking" className="text-gray-600" onClick={() => setIsMobileMenuOpen(false)}>GPS Tracking</Link>
              <Link href="/features/video-playback" className="text-gray-600" onClick={() => setIsMobileMenuOpen(false)}>Video Playback</Link>
              <Link href="/features/device-events" className="text-gray-600" onClick={() => setIsMobileMenuOpen(false)}>Device Events</Link>
              <Link href="/features/reporting" className="text-gray-600" onClick={() => setIsMobileMenuOpen(false)}>Reporting</Link>
              <Link href="/features/ai-road-defect-mapping" className="text-gray-600" onClick={() => setIsMobileMenuOpen(false)}>AI Road Defect Mapping</Link>
            </div>
          </div>

          <div className="py-2 border-b border-gray-100">
            <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2 block">Industry Solutions</span>
            <div className="flex flex-col gap-3 pl-2">
              <Link href="/features/waste-cleansing" className="text-gray-600" onClick={() => setIsMobileMenuOpen(false)}>Waste & Cleansing</Link>
              <Link href="/features/materials-handling" className="text-gray-600" onClick={() => setIsMobileMenuOpen(false)}>Materials Handling</Link>
              <Link href="/features/light-vehicle-fleets" className="text-gray-600" onClick={() => setIsMobileMenuOpen(false)}>Light Vehicle Fleets</Link>
            </div>
          </div>

          <Link href="/about" className="text-lg font-medium py-2 border-b border-gray-100" onClick={() => setIsMobileMenuOpen(false)}>
            About
          </Link>
          <Link href="/contact" className="text-lg font-medium py-2" onClick={() => setIsMobileMenuOpen(false)}>
            Contact
          </Link>
        </div>
      )}
    </nav>
  );
}