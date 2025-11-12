import { Button } from "@/components/ui/button";
import { MessageSquare, FileText, Mail } from "lucide-react";

export const CTA = () => {
  const handleWhatsApp = () => {
    window.open('https://wa.me/916383294343', '_blank');
  };

  const handleEmail = () => {
    window.location.href = 'mailto:dharshinim997@gmail.com';
  };

  const handleForm = () => {
    window.open('https://forms.gle/LFYjNQB7yPnXRbnW6', '_blank');
  };

  return (
    <section className="py-32 bg-gradient-to-br from-primary/10 via-accent/10 to-primary/5 relative overflow-hidden border-t-2 border-primary/20">
      {/* Animated Background */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-10 left-10 w-72 h-72 bg-primary/30 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-accent/30 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }} />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-8 animate-fade-up">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold">
            Ready to <span className="gradient-text">Prosper?</span>
          </h2>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            From College Projects to Career Launch — I'll Build It For You
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap justify-center gap-4 pt-8">
            <Button 
              size="lg" 
              variant="hero"
              onClick={handleWhatsApp}
              className="gap-3"
            >
              <MessageSquare className="w-5 h-5" />
              Chat on WhatsApp
            </Button>
            <Button 
              size="lg" 
              variant="accent"
              onClick={handleForm}
              className="gap-3"
            >
              <FileText className="w-5 h-5" />
              Open Google Form
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              onClick={handleEmail}
              className="gap-3 border-2 hover:border-primary/50"
            >
              <Mail className="w-5 h-5" />
              Email Me
            </Button>
          </div>

          {/* Highlights */}
          <div className="grid md:grid-cols-3 gap-6 pt-12">
            <div className="space-y-2">
              <div className="text-3xl">⚡</div>
              <div className="font-semibold text-foreground">Fast Delivery</div>
              <div className="text-sm text-muted-foreground">Quick turnaround without compromising quality</div>
            </div>
            <div className="space-y-2">
              <div className="text-3xl">💵</div>
              <div className="font-semibold text-foreground">Affordable Pricing</div>
              <div className="text-sm text-muted-foreground">Student-friendly packages that fit your budget</div>
            </div>
            <div className="space-y-2">
              <div className="text-3xl">🤝</div>
              <div className="font-semibold text-foreground">Ongoing Support</div>
              <div className="text-sm text-muted-foreground">I'm here to help even after project completion</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
