import { BrandIcon } from '@/components/brand/BrandIcon';
import { Phone, Mail, MapPin } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-border py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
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
            <div className="space-y-2">
              <a href="#services" className="block text-sm text-muted-foreground hover:text-foreground transition-colors cursor-pointer">
                Services
              </a>
              <a href="#doctors" className="block text-sm text-muted-foreground hover:text-foreground transition-colors cursor-pointer">
                Our Team
              </a>
              <a href="#testimonials" className="block text-sm text-muted-foreground hover:text-foreground transition-colors cursor-pointer">
                Testimonials
              </a>
              <a href="#appointment" className="block text-sm text-muted-foreground hover:text-foreground transition-colors cursor-pointer">
                Book Appointment
              </a>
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