import { Card, CardContent } from "@/components/ui/card";
import { Star, Quote } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";

const testimonials = [
  {
    name: "Priya",
    role: "Student",
    content: "Dharshini helped me build my portfolio website quickly and professionally — it really made me stand out for interviews!",
    rating: 5,
    avatar: "💼"
  },
  {
    name: "Arun",
    role: "College Student",
    content: "The emotional coaching session was life-changing. I feel more confident and calm handling failures and stress.",
    rating: 5,
    avatar: "🎓"
  },
  {
    name: "Meena",
    role: "Fresher",
    content: "My LinkedIn and resume were transformed by MDprosper — I started getting interview calls immediately!",
    rating: 5,
    avatar: "🚀"
  },
];

export const Testimonials = () => {
  return (
    <section id="testimonials" className="py-32 bg-gradient-to-b from-secondary/20 to-background relative overflow-hidden">
      {/* Decorative grid pattern */}
      <div className="absolute inset-0 bg-grid-pattern opacity-5" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center space-y-6 mb-20 animate-fade-up">
          <div className="inline-block p-3 bg-accent/10 rounded-2xl mb-4">
            <Quote className="w-8 h-8 text-accent" />
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold">
            What <span className="gradient-text">Students Say</span>
          </h2>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto">
            Real stories from real people I've helped achieve their dreams
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            plugins={[
              Autoplay({
                delay: 4000,
              }),
            ]}
            className="w-full"
          >
            <CarouselContent>
              {testimonials.map((testimonial, index) => (
                <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                  <div className="p-2">
                    <Card className="group hover-lift border-2 border-border/50 bg-card/80 backdrop-blur-sm hover:border-primary/50 transition-all duration-500 h-full">
                      <CardContent className="pt-8 pb-8 space-y-6 flex flex-col h-full">
                        {/* Avatar */}
                        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center text-3xl group-hover:scale-110 transition-transform duration-300">
                          {testimonial.avatar}
                        </div>
                        
                        {/* Rating */}
                        <div className="flex gap-1">
                          {[...Array(testimonial.rating)].map((_, i) => (
                            <Star key={i} className="w-5 h-5 fill-accent text-accent animate-scale-in" style={{ animationDelay: `${i * 0.1}s` }} />
                          ))}
                        </div>
                        
                        {/* Content */}
                        <p className="text-base md:text-lg leading-relaxed text-foreground/90 italic flex-grow">
                          "{testimonial.content}"
                        </p>
                        
                        {/* Author */}
                        <div className="pt-4 border-t border-border/50">
                          <div className="font-bold text-lg text-foreground group-hover:text-primary transition-colors">
                            {testimonial.name}
                          </div>
                          <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="hidden md:flex -left-12 hover:bg-primary hover:text-primary-foreground transition-colors" />
            <CarouselNext className="hidden md:flex -right-12 hover:bg-primary hover:text-primary-foreground transition-colors" />
          </Carousel>
        </div>

        {/* Trust indicators */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
          <div className="text-center space-y-2 animate-fade-up" style={{ animationDelay: '0.1s' }}>
            <div className="text-4xl md:text-5xl font-bold gradient-text">50+</div>
            <div className="text-sm md:text-base text-muted-foreground">Happy Clients</div>
          </div>
          <div className="text-center space-y-2 animate-fade-up" style={{ animationDelay: '0.2s' }}>
            <div className="text-4xl md:text-5xl font-bold gradient-text">100%</div>
            <div className="text-sm md:text-base text-muted-foreground">Satisfaction</div>
          </div>
          <div className="text-center space-y-2 animate-fade-up" style={{ animationDelay: '0.3s' }}>
            <div className="text-4xl md:text-5xl font-bold gradient-text">24/7</div>
            <div className="text-sm md:text-base text-muted-foreground">Support</div>
          </div>
          <div className="text-center space-y-2 animate-fade-up" style={{ animationDelay: '0.4s' }}>
            <div className="text-4xl md:text-5xl font-bold gradient-text">Fast</div>
            <div className="text-sm md:text-base text-muted-foreground">Delivery</div>
          </div>
        </div>
      </div>
    </section>
  );
};
