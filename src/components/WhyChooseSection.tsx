import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ShieldCheck, Palette, IndianRupee, Clock } from "lucide-react";

const reasons = [
  { icon: ShieldCheck, title: "Quality Materials", description: "Only premium-grade materials from trusted brands for lasting elegance." },
  { icon: Palette, title: "Custom Designs", description: "Every design is uniquely crafted to match your taste and lifestyle." },
  { icon: IndianRupee, title: "Transparent Pricing", description: "No hidden costs — detailed quotations with complete breakdowns." },
  { icon: Clock, title: "On-Time Delivery", description: "We respect your time with strict project timelines and milestones." },
];

const WhyChooseSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="section-padding bg-surface" ref={ref}>
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <div className="mx-auto mb-4 h-[2px] w-12 bg-primary" />
          <h2 className="mb-4 font-display text-3xl font-bold md:text-4xl lg:text-5xl">
            Why Choose <span className="gold-text">Golden Ray</span>
          </h2>
        </motion.div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((r, i) => (
            <motion.div
              key={r.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 * i }}
              className="text-center"
            >
              <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10">
                <r.icon className="h-7 w-7 text-primary" />
              </div>
              <h3 className="mb-2 font-display text-lg font-semibold text-foreground">{r.title}</h3>
              <p className="font-body text-sm leading-relaxed text-muted-foreground">{r.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseSection;
