const Footer = () => {
  return (
    <footer className="border-t border-border/50 bg-surface py-12">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col items-center gap-6 md:flex-row md:justify-between">
          <div>
            <span className="font-display text-lg font-bold">
              <span className="gold-text">Golden Ray</span>{" "}
              <span className="text-foreground">Interiors</span>
            </span>
            <p className="mt-1 font-body text-xs text-muted-foreground">
              Premium Interior Design Studio, Pimple Saudagar, Pune
            </p>
          </div>
          <p className="font-body text-xs text-muted-foreground">
            © {new Date().getFullYear()} Golden Ray Interiors. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
