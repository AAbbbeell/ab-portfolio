const Footer = () => {
  return (
    <footer className="w-full py-6 mt-12 bg-muted/30 text-center text-muted-foreground text-sm border-t border-border">
      © {new Date().getFullYear()} ABCONNECT. All rights reserved.
    </footer>
  );
};

export default Footer;
