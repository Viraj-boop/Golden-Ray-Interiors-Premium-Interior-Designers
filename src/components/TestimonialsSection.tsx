import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Priya Sharma",
    text: "Golden Ray Interiors transformed our 3BHK into a stunning luxury apartment. The attention to detail and quality of materials used was exceptional. Highly recommended!",
    rating: 5,
    project: "3BHK Apartment, Pimple Saudagar",
  },
  {
    name: "Rajesh Kulkarni",
    text: "We hired them for our office interiors and the result exceeded all expectations. Professional team, on-time delivery, and transparent pricing throughout the project.",
    rating: 5,
    project: "Corporate Office, Hinjawadi",
  },
  {
    name: "Sneha Patil",
    text: "The modular kitchen they designed for us is both beautiful and highly functional. Their 3D visualization helped us see exactly what we were getting. Amazing work!",
    rating: 5,
    project: "Modular Kitchen, Wakad",
  },
];

const TestimonialsSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="reviews" className="section-padding bg-surface" ref={ref}>
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <div className="mx-auto mb-4 h-[2px] w-12 bg-primary" />
          <h2 className="mb-4 font-display text-3xl font-bold md:text-4xl lg:text-5xl">
            Client <span className="gold-text">Testimonials</span>
          </h2>
          <div className="flex items-center justify-center gap-2">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-5 w-5 fill-primary text-primary" />
              ))}
            </div>
            <span className="font-body text-sm text-muted-foreground">4.8 / 5 Average Rating</span>
          </div>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 * i }}
              className="glass-card p-8"
            >
              <Quote className="mb-4 h-8 w-8 text-primary/30" />
              <p className="mb-6 font-body text-sm leading-relaxed text-muted-foreground italic">
                "{t.text}"
              </p>
              <div className="flex items-center gap-1 mb-3">
                {[...Array(t.rating)].map((_, j) => (
                  <Star key={j} className="h-4 w-4 fill-primary text-primary" />
                ))}
              </div>
              <p className="font-display text-base font-semibold text-foreground">{t.name}</p>
              <p className="font-body text-xs text-muted-foreground">{t.project}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
