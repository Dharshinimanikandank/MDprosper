import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Check, Zap } from "lucide-react";

const features = [
  "Custom quotes based on project scope",
  "Flexible payment options for students",
  "Free consultation to discuss your needs",
  "Unlimited revisions until you're satisfied",
  "Complete project documentation",
  "Lifetime support and maintenance"
];

export const Pricing = () => {
  return (
    <section id="pricing" className="py-32 bg-gradient-to-b from-background to-primary/5 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-10 w-72 h-72 bg-accent/20 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '1.5s' }} />
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-5xl mx-auto">
          <div className="text-center space-y-6 mb-16 animate-fade-up">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent/10 rounded-full text-accent font-semibold">
              <Zap className="w-4 h-4" />
              <span>Pricing Plans</span>
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold">
              <span className="gradient-text">Affordable</span> & Transparent
            </h2>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto">
              Student-friendly rates! Every project is tailored to your goals and budget.
            </p>
          </div>

          <Card className="relative group hover-lift border-2 border-primary/30 bg-gradient-to-br from-card via-card to-primary/5 backdrop-blur-sm overflow-hidden animate-scale-in">
            {/* Glowing border effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-accent/20 to-primary/20 opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500" />
            
            <CardHeader className="text-center space-y-6 pb-8 relative">
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mx-auto group-hover:scale-110 transition-transform duration-500">
                <span className="text-5xl">💰</span>
              </div>
              <div className="space-y-3">
                <h3 className="text-3xl md:text-4xl font-bold">Simple. Transparent. Student-Friendly.</h3>
                <p className="text-lg md:text-xl text-muted-foreground">
                  Whether it's a mini project or a professional portfolio — I'll make it perfect for you.
                </p>
              </div>
            </CardHeader>
            
            <CardContent className="space-y-8 relative">
              <div className="grid md:grid-cols-2 gap-4">
                {features.map((feature, index) => (
                  <div 
                    key={index}
                    className="flex items-start gap-3 p-4 rounded-lg bg-background/50 backdrop-blur-sm border border-border/50 hover:border-primary/50 transition-all duration-300 opacity-0 animate-fade-up"
                    style={{ 
                      animationDelay: `${index * 0.1 + 0.3}s`,
                      animationFillMode: 'forwards'
                    }}
                  >
                    <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center mt-0.5">
                      <Check className="w-4 h-4 text-primary" />
                    </div>
                    <span className="text-foreground/90 leading-relaxed">{feature}</span>
                  </div>
                ))}
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
                <Button 
                  size="lg" 
                  variant="hero" 
                  className="text-lg group/btn"
                  asChild
                >
                  <a href="https://forms.gle/LFYjNQB7yPnXRbnW6" target="_blank" rel="noopener noreferrer">
                    Get Your Quote
                    <span className="ml-2 group-hover/btn:translate-x-1 transition-transform duration-300">→</span>
                  </a>
                </Button>
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="text-lg border-2 hover:border-primary/50"
                  asChild
                >
                  <a href="https://wa.me/916383294343" target="_blank" rel="noopener noreferrer">
                    Chat on WhatsApp
                  </a>
                </Button>
              </div>

              {/* Trust badge */}
              <div className="text-center pt-6 pb-2">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent/10 rounded-full text-sm text-accent font-medium">
                  <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                  <span>No hidden charges • Pay as you grow • 100% Satisfaction Guaranteed</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};
