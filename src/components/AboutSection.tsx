import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Award, Users, Calendar, Gem } from "lucide-react";

const stats = [
  { icon: Calendar, value: "8+", label: "Years Experience" },
  { icon: Users, value: "500+", label: "Happy Clients" },
  { icon: Award, value: "350+", label: "Projects Completed" },
  { icon: Gem, value: "100%", label: "Client Satisfaction" },
];

const AboutSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="section-padding" ref={ref}>
      <div className="container mx-auto">
        <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <div className="mb-4 h-[2px] w-12 bg-primary" />
            <h2 className="mb-6 font-display text-3xl font-bold md:text-4xl lg:text-5xl">
              Crafting Interiors That <span className="gold-text">Tell Your Story</span>
            </h2>
            <p className="mb-6 font-body text-muted-foreground leading-relaxed">
              Golden Ray Interiors is a premium interior design studio based in Pimple Saudagar, Pune.
              We specialize in creating bespoke residential and commercial spaces that blend elegance
              with functionality. Our team of experienced designers transforms your vision into
              reality with meticulous attention to detail and world-class craftsmanship.
            </p>
            <p className="mb-8 font-body text-muted-foreground leading-relaxed">
              From concept to completion, we handle every aspect of interior design — ensuring
              premium quality materials, transparent pricing, and on-time delivery for every project.
              Whether it's a cozy apartment or a sprawling villa, we bring the same passion and
              dedication to every space we touch.
            </p>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 font-body text-sm font-semibold uppercase tracking-wider text-primary transition-opacity hover:opacity-80"
            >
              Get In Touch
              <span className="text-lg">→</span>
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="grid grid-cols-2 gap-4"
          >
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                className="glass-card flex flex-col items-center gap-3 p-6 text-center"
              >
                <stat.icon className="h-8 w-8 text-primary" />
                <span className="font-display text-3xl font-bold text-foreground">{stat.value}</span>
                <span className="font-body text-xs uppercase tracking-wider text-muted-foreground">
                  {stat.label}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
