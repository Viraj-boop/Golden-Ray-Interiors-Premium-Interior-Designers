import { motion } from "framer-motion";
import heroImage from "@/assets/hero-interior.jpg";

const HeroSection = () => {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Luxury interior design by Golden Ray Interiors"
          className="h-full w-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/50 to-background" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/70 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex h-full items-center">
        <div className="container mx-auto px-4 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="max-w-3xl"
          >
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: "4rem" }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mb-6 h-[2px] bg-primary"
            />
            <h1 className="mb-6 font-display text-4xl font-bold leading-tight tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
              Transforming Spaces Into{" "}
              <span className="gold-text">Luxury Experiences</span>
            </h1>
            <p className="mb-10 max-w-xl font-body text-lg text-muted-foreground md:text-xl">
              Premium interior design studio in Pimple Saudagar, Pune — crafting
              bespoke living and working environments that inspire.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row">
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center justify-center rounded-lg bg-primary px-8 py-4 font-body text-sm font-semibold uppercase tracking-wider text-primary-foreground transition-shadow hover:shadow-[0_0_30px_-5px_hsl(43_74%_49%_/_0.4)]"
              >
                Book Design Consultation
              </motion.a>
              <motion.a
                href="#portfolio"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center justify-center rounded-lg border border-primary/30 px-8 py-4 font-body text-sm font-semibold uppercase tracking-wider text-foreground backdrop-blur-sm transition-colors hover:border-primary/60 hover:bg-primary/10"
              >
                View Portfolio
              </motion.a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
      >
        <div className="flex flex-col items-center gap-2">
          <span className="font-body text-xs uppercase tracking-widest text-muted-foreground">Scroll</span>
          <div className="h-8 w-[1px] bg-gradient-to-b from-primary to-transparent" />
        </div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
