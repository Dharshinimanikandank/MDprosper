import { Separator } from "@/components/ui/separator";

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  const handleWhatsApp = () => {
    window.open('https://wa.me/916383294343', '_blank');
  };

  const handleEmail = () => {
    window.location.href = 'mailto:dharshinim997@gmail.com';
  };

  const scrollToServices = () => {
    document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-secondary/50 border-t border-border/50">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand Column */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold gradient-text">MDprosper</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Designing futures for students and freshers. Building digital identities that stand out.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-semibold text-foreground">Quick Links</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <button onClick={scrollToServices} className="hover:text-primary transition-colors">
                  Services
                </button>
              </li>
              <li>
                <a href="#about" className="hover:text-primary transition-colors">
                  About
                </a>
              </li>
              <li>
                <a href="https://forms.gle/LFYjNQB7yPnXRbnW6" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h4 className="font-semibold text-foreground">Services</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="hover:text-primary transition-colors cursor-pointer">Web Development</li>
              <li className="hover:text-primary transition-colors cursor-pointer">Career Branding</li>
              <li className="hover:text-primary transition-colors cursor-pointer">Resume Writing</li>
              <li className="hover:text-primary transition-colors cursor-pointer">Portfolio Design</li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="font-semibold text-foreground">Get in Touch</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <button onClick={handleEmail} className="hover:text-primary transition-colors">
                  dharshinim997@gmail.com
                </button>
              </li>
              <li>
                <button onClick={handleWhatsApp} className="hover:text-primary transition-colors">
                  WhatsApp: +91 6383294343
                </button>
              </li>
            </ul>
          </div>
        </div>

        <Separator className="my-8" />

        <div className="text-center text-sm text-muted-foreground">
          <p>© {currentYear} MDprosper. All rights reserved. Built with passion for students.</p>
        </div>
      </div>
    </footer>
  );
};
