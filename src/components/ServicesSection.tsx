import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Home, UtensilsCrossed, Sofa, Building2, KeyRound } from "lucide-react";

const services = [
  {
    icon: Home,
    title: "Residential Interior Design",
    description: "Complete home interiors tailored to your lifestyle — from elegant living rooms to serene bedrooms.",
  },
  {
    icon: UtensilsCrossed,
    title: "Modular Kitchen Design",
    description: "Sleek, space-efficient modular kitchens with premium finishes and smart storage solutions.",
  },
  {
    icon: Sofa,
    title: "Living Room & Bedroom Design",
    description: "Create stunning focal points with custom furniture, lighting, and curated decor elements.",
  },
  {
    icon: Building2,
    title: "Office & Commercial Interiors",
    description: "Professional workspace design that boosts productivity and reflects your brand identity.",
  },
  {
    icon: KeyRound,
    title: "Turnkey Interior Projects",
    description: "End-to-end project management from design concept to final handover — completely hassle-free.",
  },
];

const ServicesSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="services" className="section-padding bg-surface" ref={ref}>
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <div className="mx-auto mb-4 h-[2px] w-12 bg-primary" />
          <h2 className="mb-4 font-display text-3xl font-bold md:text-4xl lg:text-5xl">
            Our <span className="gold-text">Services</span>
          </h2>
          <p className="mx-auto max-w-2xl font-body text-muted-foreground">
            Comprehensive interior design solutions for every space and every style.
          </p>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 * i }}
              whileHover={{ y: -8 }}
              className="glass-card group cursor-default p-8 transition-all hover:border-primary/30"
            >
              <div className="mb-5 inline-flex rounded-lg bg-primary/10 p-3 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <service.icon className="h-6 w-6" />
              </div>
              <h3 className="mb-3 font-display text-xl font-semibold text-foreground">
                {service.title}
              </h3>
              <p className="font-body text-sm leading-relaxed text-muted-foreground">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
