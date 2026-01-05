'use client';

import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Mail, Phone, MapPin, Heart } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_FOOTER = {
  brandName: 'Connect',
  tagline: 'Where meaningful relationships begin naturally',
  description:
    'Building authentic connections through genuine conversations and warm interactions.',
  contactInfo: {
    email: 'hello@connect.com',
    phone: '+1 (555) 123-4567',
    address: '123 Connection Street, Community City, CC 12345',
  },
  quickLinks: [
    { label: 'Home', href: '/' },
    { label: 'Contact', href: '/contact' },
  ],
  legalLinks: [
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms of Service', href: '/terms' },
  ],
  socialLinks: [
    { label: 'Email Us', href: 'mailto:hello@connect.com' },
    { label: 'Call Us', href: 'tel:+15551234567' },
  ],
  copyright: '© 2024 Connect. All rights reserved.',
  madeWithLove: 'Made with care for authentic connections',
} as const;

type FooterProps = Partial<typeof DEFAULT_FOOTER>;

export default function Footer(props: FooterProps) {
  const config = { ...DEFAULT_FOOTER, ...props };
  const navigate = useSmartNavigation();

  const handleNavigation = (href: string) => {
    if (href.startsWith('mailto:') || href.startsWith('tel:')) {
      window.location.href = href;
    } else {
      navigate(href);
    }
  };

  return (
    <footer id="footer" className="bg-muted/30 text-foreground border-t border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-12 lg:py-16">
          <div className="grid gap-8 lg:grid-cols-4 md:grid-cols-2">
            {/* Brand Section */}
            <div className="lg:col-span-2 space-y-4">
              <div className="space-y-2">
                <h3 className="text-2xl font-bold text-primary">
                  <span data-editable="brandName">{config.brandName}</span>
                </h3>
                <p className="text-lg text-muted-foreground font-medium">
                  <span data-editable="tagline">{config.tagline}</span>
                </p>
              </div>
              <p className="text-muted-foreground max-w-md leading-relaxed">
                <span data-editable="description">{config.description}</span>
              </p>
            </div>

            {/* Contact Info */}
            <div className="space-y-4">
              <h4 className="font-semibold text-foreground">Get in Touch</h4>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <Mail className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <a
                    href={`mailto:${config.contactInfo.email}`}
                    className="text-muted-foreground hover:text-primary transition-colors text-sm"
                  >
                    <span data-editable="contactInfo.email">{config.contactInfo.email}</span>
                  </a>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <a
                    href={`tel:${config.contactInfo.phone.replace(/\s/g, '')}`}
                    className="text-muted-foreground hover:text-primary transition-colors text-sm"
                  >
                    <span data-editable="contactInfo.phone">{config.contactInfo.phone}</span>
                  </a>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-muted-foreground text-sm">
                    <span data-editable="contactInfo.address">{config.contactInfo.address}</span>
                  </span>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div className="space-y-4">
              <h4 className="font-semibold text-foreground">Quick Links</h4>
              <nav className="space-y-2">
                {config.quickLinks.map((link, idx) => (
                  <Button
                    key={idx}
                    variant="ghost"
                    className="h-auto p-0 justify-start text-muted-foreground hover:text-primary font-normal"
                    onClick={() => handleNavigation(link.href)}
                    data-editable-href={`quickLinks[${idx}].href`}
                    data-href={link.href}
                  >
                    <span data-editable={`quickLinks[${idx}].label`}>{link.label}</span>
                  </Button>
                ))}
              </nav>
            </div>
          </div>
        </div>

        <Separator className="bg-border" />

        {/* Bottom Footer */}
        <div className="py-6">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="flex flex-col sm:flex-row items-center gap-4 text-sm text-muted-foreground">
              <span data-editable="copyright">{config.copyright}</span>
              <div className="hidden sm:block w-1 h-1 bg-muted-foreground rounded-full"></div>
              <div className="flex items-center gap-1">
                <span data-editable="madeWithLove">{config.madeWithLove}</span>
                <Heart className="h-3 w-3 text-primary fill-current" />
              </div>
            </div>

            {/* Legal Links */}
            <div className="flex items-center gap-4">
              {config.legalLinks.map((link, idx) => (
                <Button
                  key={idx}
                  variant="ghost"
                  size="sm"
                  className="h-auto p-0 text-sm text-muted-foreground hover:text-primary"
                  onClick={() => handleNavigation(link.href)}
                  data-editable-href={`legalLinks[${idx}].href`}
                  data-href={link.href}
                >
                  <span data-editable={`legalLinks[${idx}].label`}>{link.label}</span>
                </Button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
