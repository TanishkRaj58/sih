import { useTranslation } from "react-i18next";
import { Link } from "wouter";

export default function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="bg-foreground text-background py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="text-2xl">🕉️</div>
              <span className="text-xl font-bold">TirthaYatra Sugam</span>
            </div>
            <p className="text-background/80 text-sm leading-relaxed">
              Making pilgrimage journeys seamless and spiritually fulfilling through smart technology and thoughtful service.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/booking" data-testid="footer-link-booking">
                  <span className="text-background/80 hover:text-primary transition-colors">
                    {t("bookDarshan")}
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/dashboard" data-testid="footer-link-dashboard">
                  <span className="text-background/80 hover:text-primary transition-colors">
                    {t("liveDashboard")}
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/parking" data-testid="footer-link-parking">
                  <span className="text-background/80 hover:text-primary transition-colors">
                    {t("parking")}
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/accessibility" data-testid="footer-link-accessibility">
                  <span className="text-background/80 hover:text-primary transition-colors">
                    {t("accessibility")}
                  </span>
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Temples</h4>
            <ul className="space-y-2 text-sm">
              <li className="text-background/80">Somnath Temple</li>
              <li className="text-background/80">Dwarka Temple</li>
              <li className="text-background/80">Siddhivinayak Temple</li>
              <li className="text-background/80">All Temples</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Support</h4>
            <ul className="space-y-2 text-sm">
              <li className="text-background/80">24/7 Helpline: 1800-123-4567</li>
              <li className="text-background/80">Email: support@tirthayatra.gov.in</li>
              <li className="text-background/80">Emergency: 108</li>
            </ul>
            <div className="flex space-x-3 mt-4">
              <div className="text-primary text-lg">📘</div>
              <div className="text-primary text-lg">🐦</div>
              <div className="text-primary text-lg">📷</div>
              <div className="text-primary text-lg">📺</div>
            </div>
          </div>
        </div>

        <div className="border-t border-background/20 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-background/80 text-sm">© 2024 TirthaYatra Sugam. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="text-background/80 hover:text-primary text-sm transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-background/80 hover:text-primary text-sm transition-colors">
              Terms of Service
            </a>
            <a href="#" className="text-background/80 hover:text-primary text-sm transition-colors">
              Accessibility Statement
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
