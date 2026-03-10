import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

const ContactSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section id="contact" className="section-padding" ref={ref}>
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <div className="mx-auto mb-4 h-[2px] w-12 bg-primary" />
          <h2 className="mb-4 font-display text-3xl font-bold md:text-4xl lg:text-5xl">
            Get In <span className="gold-text">Touch</span>
          </h2>
          <p className="mx-auto max-w-2xl font-body text-muted-foreground">
            Ready to transform your space? Let's discuss your project.
          </p>
        </motion.div>

        <div className="grid gap-10 lg:grid-cols-2">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col gap-6"
          >
            {[
              { icon: MapPin, title: "Visit Our Studio", text: "Pimple Saudagar, Pune, Maharashtra 411027" },
              { icon: Phone, title: "Call Us", text: "+91 98765 43210" },
              { icon: Mail, title: "Email Us", text: "hello@goldenrayinteriors.com" },
              { icon: Clock, title: "Working Hours", text: "Mon – Sat: 10:00 AM – 7:00 PM" },
            ].map((item) => (
              <div key={item.title} className="glass-card flex items-start gap-4 p-5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                  <item.icon className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="font-display text-sm font-semibold text-foreground">{item.title}</p>
                  <p className="font-body text-sm text-muted-foreground">{item.text}</p>
                </div>
              </div>
            ))}

            {/* Embedded map */}
            <div className="overflow-hidden rounded-xl border border-border/50 aspect-video">
              <iframe
                title="Golden Ray Interiors Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3781.394073469637!2d73.7939!3d18.5978!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sPimple+Saudagar%2C+Pune!5e0!3m2!1sen!2sin!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <form onSubmit={handleSubmit} className="glass-card space-y-5 p-8">
              <h3 className="mb-2 font-display text-xl font-semibold text-foreground">
                Book a Free Consultation
              </h3>
              <p className="mb-6 font-body text-sm text-muted-foreground">
                Fill in your details and our design team will get back to you within 24 hours.
              </p>

              {[
                { name: "name", label: "Full Name", type: "text", placeholder: "Your name" },
                { name: "phone", label: "Phone Number", type: "tel", placeholder: "+91" },
                { name: "email", label: "Email", type: "email", placeholder: "your@email.com" },
              ].map((field) => (
                <div key={field.name}>
                  <label className="mb-1.5 block font-body text-xs uppercase tracking-wider text-muted-foreground">
                    {field.label}
                  </label>
                  <input
                    type={field.type}
                    name={field.name}
                    placeholder={field.placeholder}
                    required
                    className="w-full rounded-lg border border-border bg-secondary/50 px-4 py-3 font-body text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-colors"
                  />
                </div>
              ))}

              <div>
                <label className="mb-1.5 block font-body text-xs uppercase tracking-wider text-muted-foreground">
                  Project Type
                </label>
                <select
                  name="projectType"
                  required
                  className="w-full rounded-lg border border-border bg-secondary/50 px-4 py-3 font-body text-sm text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-colors"
                >
                  <option value="">Select a service</option>
                  <option>Residential Interior Design</option>
                  <option>Modular Kitchen</option>
                  <option>Living Room & Bedroom</option>
                  <option>Office & Commercial</option>
                  <option>Turnkey Project</option>
                </select>
              </div>

              <div>
                <label className="mb-1.5 block font-body text-xs uppercase tracking-wider text-muted-foreground">
                  Message
                </label>
                <textarea
                  name="message"
                  rows={3}
                  placeholder="Tell us about your project..."
                  className="w-full rounded-lg border border-border bg-secondary/50 px-4 py-3 font-body text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-colors resize-none"
                />
              </div>

              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full rounded-lg bg-primary px-6 py-3.5 font-body text-sm font-semibold uppercase tracking-wider text-primary-foreground transition-shadow hover:shadow-[0_0_30px_-5px_hsl(43_74%_49%_/_0.4)]"
              >
                {submitted ? "✓ Request Sent!" : "Request Consultation"}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
