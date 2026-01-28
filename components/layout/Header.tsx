"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Phone, Menu, ChevronDown } from "lucide-react";
import { COMPANY, NAV_ITEMS } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

type NavItem = (typeof NAV_ITEMS)[number];

function hasChildren(
  item: NavItem
): item is NavItem & { children: readonly { label: string; href: string }[] } {
  return "children" in item && item.children !== undefined;
}

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [expandedItems, setExpandedItems] = useState<string[]>([]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleExpanded = (label: string) => {
    setExpandedItems((prev) =>
      prev.includes(label)
        ? prev.filter((item) => item !== label)
        : [...prev, label]
    );
  };

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full bg-white transition-all duration-300",
        scrolled ? "shadow-md py-2" : "py-4"
      )}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <span
              className={cn(
                "font-bold text-brand-green transition-all duration-300",
                scrolled ? "text-xl" : "text-2xl"
              )}
            >
              {COMPANY.name}
            </span>
          </Link>

          {/* Desktop Navigation */}
          <NavigationMenu className="hidden lg:flex">
            <NavigationMenuList>
              {NAV_ITEMS.map((item) => (
                <NavigationMenuItem key={item.label}>
                  {hasChildren(item) ? (
                    <>
                      <NavigationMenuTrigger className="bg-transparent hover:bg-brand-green-light text-gray-700 hover:text-brand-green">
                        {item.label}
                      </NavigationMenuTrigger>
                      <NavigationMenuContent>
                        <ul className="grid w-48 gap-1 p-2">
                          {item.children.map((child) => (
                            <li key={child.label}>
                              <NavigationMenuLink asChild>
                                <Link
                                  href={child.href}
                                  className="block select-none rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-brand-green-light hover:text-brand-green focus:bg-brand-green-light focus:text-brand-green"
                                >
                                  <span className="text-sm font-medium">
                                    {child.label}
                                  </span>
                                </Link>
                              </NavigationMenuLink>
                            </li>
                          ))}
                        </ul>
                      </NavigationMenuContent>
                    </>
                  ) : (
                    <NavigationMenuLink asChild>
                      <Link
                        href={item.href}
                        className="group inline-flex h-9 w-max items-center justify-center rounded-md bg-transparent px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-brand-green-light hover:text-brand-green focus:bg-brand-green-light focus:text-brand-green focus:outline-none"
                      >
                        {item.label}
                      </Link>
                    </NavigationMenuLink>
                  )}
                </NavigationMenuItem>
              ))}
            </NavigationMenuList>
          </NavigationMenu>

          {/* Desktop Right Side - Phone + CTA */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href={`tel:${COMPANY.phoneRaw}`}
              className="flex items-center gap-2 text-gray-700 hover:text-brand-green transition-colors font-medium"
            >
              <Phone className="w-4 h-4" />
              {COMPANY.phone}
            </a>
            <Button
              asChild
              className="bg-accent-orange hover:bg-orange-600 text-white font-semibold"
            >
              <Link href="/contact">Get a Quote</Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex lg:hidden items-center gap-2">
            <a
              href={`tel:${COMPANY.phoneRaw}`}
              className="p-2 text-brand-green hover:bg-brand-green-light rounded-md transition-colors"
              aria-label="Call us"
            >
              <Phone className="w-5 h-5" />
            </a>
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="hover:bg-brand-green-light"
                  aria-label="Open menu"
                >
                  <Menu className="w-6 h-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-full sm:max-w-md">
                <SheetHeader>
                  <SheetTitle className="text-left text-brand-green">
                    {COMPANY.name}
                  </SheetTitle>
                </SheetHeader>
                <nav className="flex flex-col gap-2 mt-8">
                  {NAV_ITEMS.map((item) => (
                    <div key={item.label}>
                      {hasChildren(item) ? (
                        <div>
                          <button
                            onClick={() => toggleExpanded(item.label)}
                            className="flex items-center justify-between w-full py-3 px-2 text-lg font-medium text-gray-700 hover:text-brand-green hover:bg-brand-green-light rounded-md transition-colors"
                          >
                            {item.label}
                            <ChevronDown
                              className={cn(
                                "w-5 h-5 transition-transform",
                                expandedItems.includes(item.label) &&
                                  "rotate-180"
                              )}
                            />
                          </button>
                          {expandedItems.includes(item.label) && (
                            <div className="pl-4 mt-1 space-y-1">
                              {item.children.map((child) => (
                                <Link
                                  key={child.label}
                                  href={child.href}
                                  onClick={() => setMobileMenuOpen(false)}
                                  className="block py-2 px-2 text-gray-600 hover:text-brand-green hover:bg-brand-green-light rounded-md transition-colors"
                                >
                                  {child.label}
                                </Link>
                              ))}
                            </div>
                          )}
                        </div>
                      ) : (
                        <Link
                          href={item.href}
                          onClick={() => setMobileMenuOpen(false)}
                          className="block py-3 px-2 text-lg font-medium text-gray-700 hover:text-brand-green hover:bg-brand-green-light rounded-md transition-colors"
                        >
                          {item.label}
                        </Link>
                      )}
                    </div>
                  ))}

                  {/* Mobile CTA Buttons */}
                  <div className="mt-6 pt-6 border-t space-y-3">
                    <a
                      href={`tel:${COMPANY.phoneRaw}`}
                      className="flex items-center justify-center gap-2 w-full py-3 bg-brand-green text-white rounded-lg font-semibold hover:bg-brand-green-dark transition-colors"
                    >
                      <Phone className="w-5 h-5" />
                      Call {COMPANY.phone}
                    </a>
                    <Link
                      href="/contact"
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center justify-center w-full py-3 bg-accent-orange text-white rounded-lg font-semibold hover:bg-orange-600 transition-colors"
                    >
                      Get a Quote
                    </Link>
                  </div>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
