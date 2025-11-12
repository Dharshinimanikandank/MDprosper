import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Code, GraduationCap, FileText, Linkedin, BookOpen, Lightbulb, Laptop, Sparkles, Target, Heart } from "lucide-react";

const services = [
  {
    icon: Code,
    title: "Build Websites Easily",
    description: "Personal & business websites, portfolios for students, responsive & SEO-friendly, with hosting support and bug fixing.",
    color: "text-primary",
  },
  {
    icon: GraduationCap,
    title: "College Project Help",
    description: "Mini/final year project guidance, frontend/backend/full stack development, complete documentation with reports and PPTs.",
    color: "text-accent",
  },
  {
    icon: FileText,
    title: "Resume & Portfolio Design",
    description: "Professional resumes (PDF + web), interactive personal portfolios, and personal branding websites.",
    color: "text-primary",
  },
  {
    icon: Linkedin,
    title: "Boost LinkedIn Presence",
    description: "LinkedIn profile optimization, custom banners & taglines, bio writing & personal branding strategies.",
    color: "text-accent",
  },
  {
    icon: BookOpen,
    title: "Internship & Report Assistance",
    description: "Internship documentation, professional report templates (Word/PDF), cover page & index setup.",
    color: "text-primary",
  },
  {
    icon: Lightbulb,
    title: "Complete Project Guidance",
    description: "From idea to deployment: UI + Backend + Database, presentation support, and ongoing mentorship.",
    color: "text-accent",
  },
  {
    icon: Laptop,
    title: "Help for Students Without Laptops",
    description: "Online project assistance, live coding sessions, complete documentation & submission support.",
    color: "text-primary",
  },
  {
    icon: Sparkles,
    title: "Custom Quick Solutions",
    description: "Custom web or branding work, student-tailored solutions, quick fixes and guidance when you need it.",
    color: "text-accent",
  },
  {
    icon: Target,
    title: "Placement & Career Guidance",
    description: "Placement preparation, HR interview Q&A, mock interviews, resume review, soft skills & communication training.",
    color: "text-primary",
  },
  {
    icon: Heart,
    title: "Emotional & Healing Coaching",
    description: "Emotional intelligence sessions, healing from heartbreak and failures, stress management, mindset and resilience guidance.",
    color: "text-accent",
  },
];

export const Services = () => {
  return (
    <section id="services" className="py-32 bg-gradient-to-b from-background via-secondary/20 to-background relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center space-y-6 mb-20 animate-fade-up">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent/10 rounded-full text-accent font-semibold">
            <span>✨</span>
            <span>Services</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold">
            <span className="gradient-text">What I Build</span> For You
          </h2>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto">
            From college projects to career launch — explore my services below 👇
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Card 
                key={index} 
                className="opacity-0 animate-fade-up hover-lift hover-glow group cursor-pointer border-border/50 bg-card/50 backdrop-blur-sm transition-all duration-500 hover:scale-105 hover:border-primary/50"
                style={{ 
                  animationDelay: `${index * 0.15}s`,
                  animationFillMode: 'forwards'
                }}
              >
                <CardHeader>
                  <div className="relative mb-4">
                    <div className={`absolute inset-0 rounded-lg bg-gradient-to-r ${service.color === 'text-primary' ? 'from-primary to-primary/50' : 'from-accent to-accent/50'} blur-lg opacity-0 group-hover:opacity-50 transition-opacity duration-500`} />
                    <div className={`relative w-14 h-14 rounded-lg bg-${service.color === 'text-primary' ? 'primary' : 'accent'}/10 flex items-center justify-center group-hover:scale-110 group-hover:rotate-6 transition-all duration-500`}>
                      <Icon className={`w-7 h-7 ${service.color} group-hover:scale-110 transition-transform duration-300`} />
                    </div>
                  </div>
                  <CardTitle className="text-xl group-hover:text-primary transition-all duration-300 group-hover:translate-x-1">
                    {service.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base leading-relaxed group-hover:text-foreground/80 transition-colors duration-300">
                    {service.description}
                  </CardDescription>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};
