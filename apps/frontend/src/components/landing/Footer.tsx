import { BrandIcon } from '@/components/brand/BrandIcon';
import { Phone, Mail, MapPin, Facebook, Instagram, Twitter } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-border py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <BrandIcon sizePx={28} />
              <span className="text-lg font-bold text-foreground">BrightSmile Dental</span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Providing exceptional dental care with compassion and expertise. Your smile is our
              priority.
            </p>
            {/* Social links */}
            <div className="flex items-center gap-3">
              <a
                href="https://www.facebook.com/brightsmile.dental"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="BrightSmile Dental on Facebook"
                className="size-9 rounded-lg bg-muted flex items-center justify-center text-muted-foreground hover:bg-primary/10 hover:text-primary transition-colors cursor-pointer"
              >
                <Facebook className="size-4" />
              </a>
              <a
                href="https://www.instagram.com/brightsmile.dental"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="BrightSmile Dental on Instagram"
                className="size-9 rounded-lg bg-muted flex items-center justify-center text-muted-foreground hover:bg-primary/10 hover:text-primary transition-colors cursor-pointer"
              >
                <Instagram className="size-4" />
              </a>
              <a
                href="https://twitter.com/brightsmile_dental"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="BrightSmile Dental on Twitter"
                className="size-9 rounded-lg bg-muted flex items-center justify-center text-muted-foreground hover:bg-primary/10 hover:text-primary transition-colors cursor-pointer"
              >
                <Twitter className="size-4" />
              </a>
            </div>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-foreground">Contact Us</h3>
            <div className="space-y-3">
              <a
                href="tel:+15551234567"
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
              >
                <Phone className="size-4 shrink-0" />
                (555) 123-4567
              </a>
              <a
                href="mailto:hello@brightsmile.dental"
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
              >
                <Mail className="size-4 shrink-0" />
                hello@brightsmile.dental
              </a>
              <div className="flex items-start gap-2 text-sm text-muted-foreground">
                <MapPin className="size-4 shrink-0 mt-0.5" />
                <span>123 Dental Way, Suite 200<br />San Francisco, CA 94102</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-foreground">Quick Links</h3>
            <nav className="space-y-2" aria-label="Footer navigation">
              <a href="#services" className="block text-sm text-muted-foreground hover:text-foreground transition-colors cursor-pointer">
                Services
              </a>
              <a href="#doctors" className="block text-sm text-muted-foreground hover:text-foreground transition-colors cursor-pointer">
                Our Team
              </a>
              <a href="#testimonials" className="block text-sm text-muted-foreground hover:text-foreground transition-colors cursor-pointer">
                Testimonials
              </a>
              <a href="#faq" className="block text-sm text-muted-foreground hover:text-foreground transition-colors cursor-pointer">
                FAQ
              </a>
              <a href="#appointment" className="block text-sm text-muted-foreground hover:text-foreground transition-colors cursor-pointer">
                Book Appointment
              </a>
            </nav>
          </div>

          {/* Hours */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-foreground">Office Hours</h3>
            <div className="space-y-2 text-sm text-muted-foreground">
              <p>Monday – Friday: 8:00 AM – 6:00 PM</p>
              <p>Saturday: 9:00 AM – 2:00 PM</p>
              <p>Sunday: Closed</p>
            </div>
          </div>
        </div>

        <div className="border-t border-border pt-6 text-center">
          <p className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} BrightSmile Dental. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}