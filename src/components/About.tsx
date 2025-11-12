import { Badge } from "@/components/ui/badge";
import { Code2, Sparkles, TrendingUp } from "lucide-react";

export const About = () => {
  return (
    <section id="about" className="py-32 bg-gradient-to-br from-background via-primary/5 to-background relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-accent/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center max-w-7xl mx-auto">
          {/* Left Column - Content */}
          <div className="space-y-8 animate-fade-up">
            <Badge variant="outline" className="px-5 py-2.5 text-sm font-semibold border-primary/50 bg-primary/5">
              About MDprosper
            </Badge>
            
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
              Building Digital Identities <br />
              <span className="gradient-text">That Stand Out</span>
            </h2>
            
            <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
              <p>
                I'm a <span className="font-bold text-primary">MERN Stack Developer</span> and{" "}
                <span className="font-bold text-accent">Creative Freelancer</span> helping students, individuals, 
                and startups build strong digital identities.
              </p>
              
              <p>
                My work blends technical development with career branding, so you can grow faster — even without advanced resources.
              </p>
              
              <div className="p-6 bg-card/80 backdrop-blur border-l-4 border-primary rounded-lg">
                <p className="text-xl font-semibold text-foreground italic">
                  "My goal is to bring clarity, creativity, and confidence into every project — whether it's for a student's first step or a company's next leap."
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-4">
              <Badge className="px-4 py-2 bg-primary/10 text-primary hover:bg-primary/20 border-primary/20">MERN Stack</Badge>
              <Badge className="px-4 py-2 bg-accent/10 text-accent hover:bg-accent/20 border-accent/20">Web Development</Badge>
              <Badge className="px-4 py-2 bg-primary/10 text-primary hover:bg-primary/20 border-primary/20">UI/UX Design</Badge>
              <Badge className="px-4 py-2 bg-accent/10 text-accent hover:bg-accent/20 border-accent/20">Career Coaching</Badge>
              <Badge className="px-4 py-2 bg-primary/10 text-primary hover:bg-primary/20 border-primary/20">Emotional Intelligence</Badge>
            </div>
          </div>

          {/* Right Column - Features Grid */}
          <div className="grid gap-6 animate-scale-in" style={{ animationDelay: '0.3s' }}>
            <div className="group p-8 rounded-2xl bg-gradient-to-br from-primary/10 to-primary/5 border border-primary/20 hover:border-primary/40 transition-all duration-500 hover:scale-105 hover:shadow-2xl">
              <div className="w-14 h-14 rounded-xl bg-primary/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                <Code2 className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-2xl font-bold mb-3 text-foreground">Full-Stack Expertise</h3>
              <p className="text-muted-foreground leading-relaxed">
                From frontend magic to backend power, I build complete web solutions that work seamlessly.
              </p>
            </div>

            <div className="group p-8 rounded-2xl bg-gradient-to-br from-accent/10 to-accent/5 border border-accent/20 hover:border-accent/40 transition-all duration-500 hover:scale-105 hover:shadow-2xl">
              <div className="w-14 h-14 rounded-xl bg-accent/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                <Sparkles className="w-7 h-7 text-accent" />
              </div>
              <h3 className="text-2xl font-bold mb-3 text-foreground">Creative Design</h3>
              <p className="text-muted-foreground leading-relaxed">
                Beautiful, modern designs that capture attention and convert visitors into customers.
              </p>
            </div>

            <div className="group p-8 rounded-2xl bg-gradient-to-br from-primary/10 to-accent/10 border border-primary/20 hover:border-accent/40 transition-all duration-500 hover:scale-105 hover:shadow-2xl">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                <TrendingUp className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-2xl font-bold mb-3 text-foreground">Career Growth Focus</h3>
              <p className="text-muted-foreground leading-relaxed">
                Every project is designed to help you stand out and accelerate your career journey.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
