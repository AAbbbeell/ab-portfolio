import Link from "next/link";

const Footer = () => {
  return (
    <footer className="w-full py-8 mt-12 bg-muted/50 text-center text-muted-foreground text-sm border-t border-border">
      <div className="container mx-auto px-6">
        <nav aria-label="Footer" className="mb-4">
          <ul className="flex flex-wrap justify-center gap-x-5 gap-y-2">
            <li><Link href="/" className="hover:text-foreground transition-colors">Home</Link></li>
            <li><Link href="/projects" className="hover:text-foreground transition-colors">Projects</Link></li>
            <li><Link href="/about" className="hover:text-foreground transition-colors">About</Link></li>
            <li><Link href="/services" className="hover:text-foreground transition-colors">Services</Link></li>
            <li><Link href="/faq" className="hover:text-foreground transition-colors">FAQ</Link></li>
            <li><Link href="/contact" className="hover:text-foreground transition-colors">Contact</Link></li>
          </ul>
        </nav>
        <p>© {new Date().getFullYear()} ABCONNECT. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
12345567