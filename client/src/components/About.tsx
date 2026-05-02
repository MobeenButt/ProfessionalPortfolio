import { motion } from "framer-motion";
import { GraduationCap, Code, Laptop, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
      },
    },
  };

  return (
    <section id="about" className="section-padding bg-gray-50">
      <div className="container-custom">
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gradient mb-6">About Me</h2>
          <div className="w-24 h-1 bg-black mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Passionate about crafting digital experiences that make a difference
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="relative">
              <div className="absolute -top-6 -left-6 w-full h-full bg-black rounded-2xl opacity-10"></div>
              <img
                src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=90"
                alt="Developer working on modern setup"
                className="relative rounded-2xl shadow-elegant-lg w-full h-auto"
                loading="lazy"
              />
              <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-xl shadow-elegant-lg">
                <div className="text-2xl font-bold text-black">3+</div>
                <div className="text-sm text-gray-600">Years Experience</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="space-y-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.div variants={itemVariants} className="space-y-6">
              <h3 className="text-3xl font-bold text-black">
                Crafting Digital Excellence
              </h3>
              <div className="professional-border space-y-4">
                <p className="text-lg text-gray-700 leading-relaxed">
                  I'm a passionate software developer with a focus on creating efficient, scalable, 
                  and user-centric applications. My journey in technology began with curiosity about 
                  how digital systems work and evolved into a career dedicated to building exceptional 
                  software solutions.
                </p>
                <p className="text-lg text-gray-700 leading-relaxed">
                  I specialize in modern web technologies and full-stack development, constantly 
                  learning and adapting to new frameworks and best practices. Every project is an 
                  opportunity to create something meaningful and impactful.
                </p>
              </div>
            </motion.div>

            <motion.div
              className="grid grid-cols-1 sm:grid-cols-2 gap-6"
              variants={itemVariants}
            >
              {[
                { icon: GraduationCap, title: "Computer Science Graduate", desc: "Strong foundation in CS principles" },
                { icon: Code, title: "Full Stack Developer", desc: "End-to-end application development" },
                { icon: Laptop, title: "Problem Solver", desc: "Creative solutions to complex challenges" },
                { icon: Globe, title: "Open Source Contributor", desc: "Active in the developer community" },
              ].map((item, index) => (
                <motion.div
                  key={item.title}
                  className="flex items-start space-x-4 p-4 bg-white rounded-xl shadow-elegant hover:shadow-elegant-lg transition-all duration-300"
                  whileHover={{ y: -2 }}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <div className="p-3 bg-black text-white rounded-lg">
                    <item.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-black mb-1">{item.title}</h4>
                    <p className="text-sm text-gray-600">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            <motion.div variants={itemVariants} className="pt-4">
              <Button asChild className="btn-primary">
                <a href="#contact">Let's Work Together</a>
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
