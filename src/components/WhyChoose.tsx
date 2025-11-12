import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { CheckCircle2, Clock, DollarSign, HeartHandshake, Sparkles, Target } from "lucide-react";

const reasons = [
  {
    icon: HeartHandshake,
    title: "Student-Friendly Approach",
    description: "Designed for beginners with no technical background. I speak your language and understand your needs.",
    color: "primary"
  },
  {
    icon: CheckCircle2,
    title: "End-to-End Solutions",
    description: "From concept to deployment, I handle everything so you can focus on what matters most.",
    color: "accent"
  },
  {
    icon: Clock,
    title: "Fast Delivery",
    description: "Quick turnaround without compromising quality. Your deadlines are my priority.",
    color: "primary"
  },
  {
    icon: DollarSign,
    title: "Affordable Pricing",
    description: "Student-friendly packages that fit your budget. Quality work shouldn't break the bank.",
    color: "accent"
  },
  {
    icon: Sparkles,
    title: "Career-Ready Results",
    description: "Projects designed to impress recruiters and help you stand out from the competition.",
    color: "primary"
  },
  {
    icon: Target,
    title: "Ongoing Support",
    description: "I'm here to help even after project completion. Your success is my success.",
    color: "accent"
  },
];

export const WhyChoose = () => {
  return (
    <section className="py-32 bg-gradient-to-br from-background via-accent/5 to-background relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center space-y-6 mb-20 animate-fade-up">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full text-primary font-semibold">
            <Sparkles className="w-4 h-4" />
            <span>Why Choose Us</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold">
            Why Choose <span className="gradient-text">MDprosper?</span>
          </h2>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto">
            Projects and portfolios that impress recruiters and stand out from the crowd
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;
            const isPrimary = reason.color === "primary";
            
            return (
              <Card 
                key={index} 
                className="group hover-lift border-2 border-border/50 bg-card/50 backdrop-blur-sm hover:border-primary/50 transition-all duration-500 opacity-0 animate-fade-up overflow-hidden"
                style={{ 
                  animationDelay: `${index * 0.15}s`,
                  animationFillMode: 'forwards'
                }}
              >
                {/* Gradient overlay on hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${isPrimary ? 'from-primary/5 to-transparent' : 'from-accent/5 to-transparent'} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                
                <CardHeader className="relative">
                  <div className="flex items-start gap-4">
                    <div className={`relative flex-shrink-0 w-14 h-14 rounded-xl bg-gradient-to-br ${isPrimary ? 'from-primary/20 to-primary/10' : 'from-accent/20 to-accent/10'} flex items-center justify-center group-hover:scale-110 group-hover:rotate-6 transition-all duration-500`}>
                      <div className={`absolute inset-0 rounded-xl bg-gradient-to-br ${isPrimary ? 'from-primary to-primary/50' : 'from-accent to-accent/50'} blur-lg opacity-0 group-hover:opacity-50 transition-opacity duration-500`} />
                      <Icon className={`relative w-7 h-7 ${isPrimary ? 'text-primary' : 'text-accent'}`} />
                    </div>
                    <h3 className="text-xl md:text-2xl font-bold text-foreground group-hover:text-primary transition-colors duration-300 pt-2">
                      {reason.title}
                    </h3>
                  </div>
                </CardHeader>
                <CardContent className="relative">
                  <p className="text-base text-muted-foreground leading-relaxed group-hover:text-foreground/80 transition-colors duration-300">
                    {reason.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};
