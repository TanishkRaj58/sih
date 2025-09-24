import { Link, useLocation } from "wouter";
import { useTranslation } from "react-i18next";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import LanguageSelector from "./language-selector";

export default function Header() {
  const { t } = useTranslation();
  const [location] = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { path: "/", label: t("home") },
    { path: "/booking", label: t("bookDarshan") },
    { path: "/dashboard", label: t("liveDashboard") },
    { path: "/parking", label: t("parking") },
    { path: "/accessibility", label: t("accessibility") },
    { path: "/contact", label: t("contact") },
  ];

  const NavLink = ({ path, label }: { path: string; label: string }) => (
    <Link href={path} data-testid={`nav-link-${path.replace('/', '')}`}>
      <span
        className={`text-foreground hover:text-primary transition-colors font-medium ${
          location === path ? "text-primary" : ""
        }`}
      >
        {label}
      </span>
    </Link>
  );

  return (
    <header className="sticky top-0 z-50 glass-effect border-b border-border">
      <div className="container mx-auto px-4 py-4">
        <nav className="flex items-center justify-between">
          <Link href="/" data-testid="logo-link">
            <div className="flex items-center space-x-2">
              <div className="text-2xl">🕉️</div>
              <span className="text-xl font-bold text-foreground">TirthaYatra Sugam</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <NavLink key={item.path} path={item.path} label={item.label} />
            ))}
          </div>

          {/* Language Selector and Mobile Menu */}
          <div className="flex items-center space-x-4">
            <LanguageSelector />

            {/* Mobile Menu */}
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="md:hidden" data-testid="mobile-menu-trigger">
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px]">
                <div className="flex flex-col space-y-4 mt-6">
                  {navItems.map((item) => (
                    <Link
                      key={item.path}
                      href={item.path}
                      onClick={() => setIsOpen(false)}
                      data-testid={`mobile-nav-link-${item.path.replace('/', '')}`}
                    >
                      <span
                        className={`block text-lg font-medium transition-colors hover:text-primary ${
                          location === item.path ? "text-primary" : "text-foreground"
                        }`}
                      >
                        {item.label}
                      </span>
                    </Link>
                  ))}
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </nav>
      </div>
    </header>
  );
}
