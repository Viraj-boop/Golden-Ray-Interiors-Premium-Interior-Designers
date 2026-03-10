import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { MessageSquare, PenTool, Monitor, Hammer } from "lucide-react";

const steps = [
  { icon: MessageSquare, step: "01", title: "Consultation", description: "We understand your vision, requirements, and budget through an in-depth discussion." },
  { icon: PenTool, step: "02", title: "Design Planning", description: "Our designers create detailed floor plans, mood boards, and material selections." },
  { icon: Monitor, step: "03", title: "3D Visualization", description: "See your space come alive with photorealistic 3D renders before execution begins." },
  { icon: Hammer, step: "04", title: "Execution", description: "Our skilled craftsmen bring the design to life with precision and quality materials." },
];

const ProcessSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="process" className="section-padding" ref={ref}>
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <div className="mx-auto mb-4 h-[2px] w-12 bg-primary" />
          <h2 className="mb-4 font-display text-3xl font-bold md:text-4xl lg:text-5xl">
            Our <span className="gold-text">Process</span>
          </h2>
          <p className="mx-auto max-w-2xl font-body text-muted-foreground">
            A seamless journey from concept to completion.
          </p>
        </motion.div>

        <div className="relative grid gap-8 md:grid-cols-4">
          {/* Connecting line */}
          <div className="absolute top-12 left-[calc(12.5%)] right-[calc(12.5%)] hidden h-[1px] bg-gradient-to-r from-transparent via-primary/30 to-transparent md:block" />

          {steps.map((s, i) => (
            <motion.div
              key={s.step}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.15 * i }}
              className="relative text-center"
            >
              <div className="relative mx-auto mb-6 flex h-24 w-24 items-center justify-center">
                <div className="absolute inset-0 rounded-full border border-primary/20" />
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                  <s.icon className="h-7 w-7 text-primary" />
                </div>
              </div>
              <span className="mb-2 block font-display text-sm font-bold text-primary">{s.step}</span>
              <h3 className="mb-2 font-display text-xl font-semibold text-foreground">{s.title}</h3>
              <p className="font-body text-sm leading-relaxed text-muted-foreground">{s.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
