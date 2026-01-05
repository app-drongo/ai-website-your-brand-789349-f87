'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { useState } from 'react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_CONTACT = {
  title: "Let's Start a Conversation",
  subtitle:
    "We're here to listen and connect. Reach out and let's build something meaningful together.",
  formTitle: 'Send us a message',
  formSubtitle: "Your thoughts matter to us. Share what's on your mind.",
  nameLabel: 'Your Name',
  namePlaceholder: 'Enter your full name',
  emailLabel: 'Email Address',
  emailPlaceholder: 'your@email.com',
  messageLabel: 'Your Message',
  messagePlaceholder: "Tell us what you're thinking about...",
  submitText: 'Send Message',
  contactMethods: [
    {
      title: 'Email Us',
      description: 'Drop us a line anytime',
      value: 'hello@company.com',
    },
    {
      title: 'Call Us',
      description: "Let's talk it through",
      value: '+1 (555) 123-4567',
    },
    {
      title: 'Visit Us',
      description: 'Come say hello in person',
      value: '123 Main Street, City, State 12345',
    },
  ],
} as const;

type ContactProps = Partial<typeof DEFAULT_CONTACT>;

export default function Contact(props: ContactProps) {
  const config = { ...DEFAULT_CONTACT, ...props };
  const navigate = useSmartNavigation();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Reset form
    setFormData({ name: '', email: '', message: '' });
    setIsSubmitting(false);
  };

  return (
    <section id="contact" className="bg-background text-foreground py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 text-foreground">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 max-w-6xl mx-auto">
          {/* Contact Methods */}
          <div className="space-y-8">
            <div className="mb-8">
              <h3 className="text-2xl font-semibold mb-4 text-foreground">Get in Touch</h3>
              <p className="text-muted-foreground">
                Choose the way that feels most comfortable for you. We're here and ready to connect.
              </p>
            </div>

            <div className="space-y-6">
              {config.contactMethods.map((method, idx) => (
                <Card
                  key={idx}
                  className="bg-card border-border hover:bg-accent/50 transition-colors"
                >
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="text-primary mt-1">
                        {idx === 0 && <Mail className="h-6 w-6" />}
                        {idx === 1 && <Phone className="h-6 w-6" />}
                        {idx === 2 && <MapPin className="h-6 w-6" />}
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-card-foreground mb-1">
                          <span data-editable={`contactMethods[${idx}].title`}>{method.title}</span>
                        </h4>
                        <p className="text-sm text-muted-foreground mb-2">
                          <span data-editable={`contactMethods[${idx}].description`}>
                            {method.description}
                          </span>
                        </p>
                        <p className="text-card-foreground font-medium">
                          <span data-editable={`contactMethods[${idx}].value`}>{method.value}</span>
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Contact Form */}
          <Card className="bg-card border-border">
            <CardContent className="p-8">
              <div className="mb-6">
                <h3 className="text-2xl font-semibold mb-2 text-card-foreground">
                  <span data-editable="formTitle">{config.formTitle}</span>
                </h3>
                <p className="text-muted-foreground">
                  <span data-editable="formSubtitle">{config.formSubtitle}</span>
                </p>
              </div>

              <form
                onSubmit={handleSubmit}
                className="space-y-6"
                data-form-id="695be7c5e3382d247b5f1437"
              >
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-card-foreground">
                    <span data-editable="nameLabel">{config.nameLabel}</span>
                  </Label>
                  <Input
                    id="name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder={config.namePlaceholder}
                    required
                    className="bg-background border-input text-foreground placeholder:text-muted-foreground focus:ring-ring"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email" className="text-card-foreground">
                    <span data-editable="emailLabel">{config.emailLabel}</span>
                  </Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder={config.emailPlaceholder}
                    required
                    className="bg-background border-input text-foreground placeholder:text-muted-foreground focus:ring-ring"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message" className="text-card-foreground">
                    <span data-editable="messageLabel">{config.messageLabel}</span>
                  </Label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder={config.messagePlaceholder}
                    required
                    rows={5}
                    className="bg-background border-input text-foreground placeholder:text-muted-foreground focus:ring-ring resize-none"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50"
                >
                  <div className="flex items-center justify-center gap-2">
                    {isSubmitting ? (
                      <div className="h-4 w-4 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent" />
                    ) : (
                      <Send className="h-4 w-4" />
                    )}
                    <span data-editable="submitText">
                      {isSubmitting ? 'Sending...' : config.submitText}
                    </span>
                  </div>
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
