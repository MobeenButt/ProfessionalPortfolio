import { useState, useEffect } from "react";
import { Link } from "wouter";
import { useMobile } from "@/hooks/use-mobile";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import ThemeToggle from "@/components/ThemeToggle";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";

const navItems = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const isMobile = useMobile();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      setScrolled(scrollPosition > 50);

      // Update active section based on scroll position
      const sections = navItems.map(item => item.href.substring(1));
      const currentSection = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
<<<<<<< HEAD

=======
      
>>>>>>> a2f9d16404105031d7bf2add8ca28854ab498ec3
      if (currentSection) {
        setActiveSection(currentSection);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

<<<<<<< HEAD
  const headerClasses = `fixed w-full z-50 transition-all duration-500 ${scrolled
    ? "glass-header shadow-modern-lg py-4"
    : "bg-transparent py-6"
    }`;

  return (
    <motion.header
=======
  const headerClasses = `fixed w-full z-50 transition-all duration-500 ${
    scrolled 
      ? "glass-effect shadow-elegant-lg py-3" 
      : "bg-transparent py-6"
  }`;

  return (
    <motion.header 
>>>>>>> a2f9d16404105031d7bf2add8ca28854ab498ec3
      className={headerClasses}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="container-custom flex justify-between items-center">
        <Link href="/">
<<<<<<< HEAD
          <motion.a
            className="text-3xl font-black gradient-text-static transition-all duration-300"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            MB<span className="text-muted-foreground">.</span>
=======
          <motion.a 
            className="text-2xl font-bold text-black hover:text-gray-700 transition-colors duration-200"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            MB<span className="text-gray-600">.</span>
>>>>>>> a2f9d16404105031d7bf2add8ca28854ab498ec3
          </motion.a>
        </Link>

        {/* Desktop Navigation */}
        {!isMobile && (
          <nav className="hidden md:block">
            <ul className="flex items-center space-x-1">
              {navItems.map((item, index) => {
                const isActive = activeSection === item.href.substring(1);
                return (
<<<<<<< HEAD
                  <motion.li
=======
                  <motion.li 
>>>>>>> a2f9d16404105031d7bf2add8ca28854ab498ec3
                    key={item.href}
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <a
                      href={item.href}
<<<<<<< HEAD
                      className={`nav-link ${isActive ? "nav-link-active" : ""}`}
                    >
                      {item.label}
=======
                      className={`relative px-4 py-2 font-medium transition-all duration-200 rounded-lg ${
                        isActive 
                          ? "text-black bg-gray-100" 
                          : "text-gray-600 hover:text-black hover:bg-gray-50"
                      }`}
                    >
                      {item.label}
                      {isActive && (
                        <motion.div
                          className="absolute bottom-0 left-1/2 w-1 h-1 bg-black rounded-full"
                          layoutId="activeIndicator"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          style={{ x: "-50%" }}
                        />
                      )}
>>>>>>> a2f9d16404105031d7bf2add8ca28854ab498ec3
                    </a>
                  </motion.li>
                );
              })}
            </ul>
          </nav>
        )}

<<<<<<< HEAD
        {/* Desktop Actions */}
        {!isMobile && (
          <motion.div
            className="flex items-center gap-4"
=======
        {/* CTA Button - Desktop */}
        {!isMobile && (
          <motion.div
>>>>>>> a2f9d16404105031d7bf2add8ca28854ab498ec3
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
<<<<<<< HEAD
            <ThemeToggle />
            <a href="#contact" className="btn-primary">
              Let's Talk
            </a>
=======
            <Button asChild className="btn-primary">
              <a href="#contact">Let's Talk</a>
            </Button>
>>>>>>> a2f9d16404105031d7bf2add8ca28854ab498ec3
          </motion.div>
        )}

        {/* Mobile Navigation */}
        {isMobile && (
<<<<<<< HEAD
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger asChild>
                <motion.button
                  className="theme-toggle"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
=======
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button 
                variant="ghost" 
                size="icon"
                className="hover:bg-gray-100 transition-colors duration-200"
              >
>>>>>>> a2f9d16404105031d7bf2add8ca28854ab498ec3
                <AnimatePresence mode="wait">
                  {open ? (
                    <motion.div
                      key="close"
                      initial={{ rotate: -90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: 90, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <X className="h-6 w-6" />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="menu"
                      initial={{ rotate: 90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: -90, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <Menu className="h-6 w-6" />
                    </motion.div>
                  )}
                </AnimatePresence>
<<<<<<< HEAD
                </motion.button>
              </SheetTrigger>
              <SheetContent side="right" className="w-80 bg-card border-l border-border">
                <div className="flex flex-col space-y-6 mt-8">
                  <div className="text-2xl font-bold gradient-text-static mb-4">
                    Navigation
                  </div>
                  {navItems.map((item, index) => (
                    <motion.a
                      key={item.href}
                      href={item.href}
                      className="text-lg font-semibold py-4 px-6 text-muted-foreground hover:text-foreground hover:bg-accent rounded-xl transition-all duration-300"
                      onClick={() => setOpen(false)}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                      whileHover={{ x: 4 }}
                    >
                      {item.label}
                    </motion.a>
                  ))}
                  <motion.div
                    className="pt-6 border-t border-border"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.3, delay: 0.5 }}
                  >
                    <a
                      href="#contact"
                      onClick={() => setOpen(false)}
                      className="btn-primary w-full text-center block"
                    >
                      Let's Talk
                    </a>
                  </motion.div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
=======
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-80">
              <div className="flex flex-col space-y-6 mt-8">
                <div className="text-2xl font-bold text-black mb-4">
                  Navigation
                </div>
                {navItems.map((item, index) => (
                  <motion.a
                    key={item.href}
                    href={item.href}
                    className="text-lg font-medium py-3 px-4 text-gray-700 hover:text-black hover:bg-gray-50 rounded-lg transition-all duration-200"
                    onClick={() => setOpen(false)}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    whileHover={{ x: 4 }}
                  >
                    {item.label}
                  </motion.a>
                ))}
                <motion.div
                  className="pt-4 border-t border-gray-200"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.3, delay: 0.5 }}
                >
                  <Button asChild className="btn-primary w-full">
                    <a href="#contact" onClick={() => setOpen(false)}>
                      Let's Talk
                    </a>
                  </Button>
                </motion.div>
              </div>
            </SheetContent>
          </Sheet>
>>>>>>> a2f9d16404105031d7bf2add8ca28854ab498ec3
        )}
      </div>
    </motion.header>
  );
}
