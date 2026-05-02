import { motion } from "framer-motion";
import { useGitHubUser } from "@/hooks/useGitHubData";
import { Button } from "@/components/ui/button";
import { Github, Linkedin, Twitter, Download, ArrowRight } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

export default function Hero() {
  const { data: githubUser, isLoading } = useGitHubUser();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  const imageVariants = {
    hidden: { opacity: 0, scale: 0.8, rotate: -10 },
    visible: {
      opacity: 1,
      scale: 1,
      rotate: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut",
      },
    },
  };

  return (
    <section
      id="home"
      className="min-h-screen flex items-center pt-16 bg-gradient-to-br from-white via-gray-50 to-white relative overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
      
      <div className="container-custom section-padding relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div
            className="space-y-8"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.div variants={itemVariants} className="space-y-4">
              <motion.span
                className="inline-block px-4 py-2 bg-black text-white text-sm font-medium rounded-full"
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 400, damping: 10 }}
              >
                👋 Hello, I'm
              </motion.span>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight">
                <span className="text-gradient">Mobeen</span>
                <br />
                <span className="text-black">Butt</span>
              </h1>
            </motion.div>

            <motion.div variants={itemVariants} className="space-y-4">
              <h2 className="text-2xl md:text-3xl font-semibold text-gray-700">
                Software Developer
              </h2>
              <div className="professional-border">
                <p className="text-lg text-gray-600 leading-relaxed max-w-xl">
                  I craft exceptional digital experiences with clean code and modern technologies. 
                  Passionate about building scalable applications that make a difference.
                </p>
              </div>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Button 
                asChild 
                size="lg" 
                className="btn-primary group"
              >
                <a href="#projects" className="flex items-center gap-2">
                  View My Work
                  <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </a>
              </Button>
              <Button 
                variant="outline" 
                asChild 
                size="lg" 
                className="btn-secondary group"
              >
                <a href="#contact" className="flex items-center gap-2">
                  <Download className="h-4 w-4 group-hover:scale-110 transition-transform" />
                  Download CV
                </a>
              </Button>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="flex items-center gap-6 pt-4"
            >
              <span className="text-sm font-medium text-gray-500 uppercase tracking-wider">
                Connect
              </span>
              <div className="flex gap-4">
                {[
                  { href: "https://github.com/MobeenButt", icon: Github, label: "GitHub" },
                  { href: "https://linkedin.com", icon: Linkedin, label: "LinkedIn" },
                  { href: "https://twitter.com", icon: Twitter, label: "Twitter" },
                ].map(({ href, icon: Icon, label }) => (
                  <motion.a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 bg-white border border-gray-200 rounded-lg hover:bg-black hover:text-white hover:border-black transition-all duration-200 shadow-elegant hover:shadow-elegant-lg"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    aria-label={label}
                  >
                    <Icon className="h-5 w-5" />
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            className="flex justify-center lg:justify-end"
            variants={imageVariants}
            initial="hidden"
            animate="visible"
          >
            <div className="relative">
              {/* Decorative elements */}
              <div className="absolute -top-4 -left-4 w-24 h-24 bg-black rounded-full opacity-10"></div>
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-gray-200 rounded-full opacity-50"></div>
              
              {/* Main image container */}
              <div className="relative">
                <div className="absolute -inset-1 bg-gradient-to-r from-black via-gray-600 to-black rounded-2xl blur-sm opacity-30"></div>
                {isLoading ? (
                  <Skeleton className="relative w-80 h-80 lg:w-96 lg:h-96 rounded-2xl" />
                ) : (
                  <motion.img
                    src={`${githubUser?.avatar_url || "https://github.com/MobeenButt.png"}?s=400`}
                    alt="Mobeen Butt - Software Developer"
                    className="relative w-80 h-80 lg:w-96 lg:h-96 object-cover rounded-2xl border-4 border-white shadow-elegant-lg"
                    whileHover={{ scale: 1.02 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    loading="eager"
                    fetchPriority="high"
                  />
                )}
                
                {/* Floating badge */}
                <motion.div
                  className="absolute -bottom-4 -left-4 bg-black text-white px-4 py-2 rounded-lg shadow-elegant-lg"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1, duration: 0.5 }}
                >
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                    <span className="text-sm font-medium">Available for work</span>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
