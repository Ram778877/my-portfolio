import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import { 
  Phone, 
  Mail, 
  Linkedin, 
  Github, 
  ExternalLink, 
  Menu, 
  X,
  Code,
  Database,
  ShoppingCart,
  Brain,
  Users,
  ChevronDown
} from 'lucide-react';
import ContactForm from './components/ContactForm';
import AnimatedSection from './components/AnimatedSection';
import ParallaxSection from './components/ParallaxSection';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const { scrollYProgress } = useScroll();
  const backgroundY = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'projects', 'internship', 'resume', 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetHeight = element.offsetHeight;
          
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  const projects = [
    {
      title: "AI Diet Plan Maker",
      description: "An intelligent application that creates personalized diet plans using machine learning algorithms. The system analyzes user preferences, health goals, and dietary restrictions to generate customized meal recommendations with nutritional tracking.",
      technologies: ["Python", "Machine Learning", "Flask", "TensorFlow", "React"],
      icon: <Brain className="w-8 h-8" />
    },
    {
      title: "Student Management System",
      description: "A comprehensive web-based platform for educational institutions to manage student records, grades, attendance, and course enrollment. Features include automated report generation, parent-teacher communication, and administrative dashboards.",
      technologies: ["Java", "Spring Boot", "MySQL", "React", "Bootstrap"],
      icon: <Users className="w-8 h-8" />
    },
    {
      title: "E-commerce Project",
      description: "A full-stack e-commerce solution with modern shopping cart functionality, secure payment integration, inventory management, and user authentication. Includes admin panel for product management and order tracking.",
      technologies: ["Node.js", "Express", "MongoDB", "React", "Stripe API"],
      icon: <ShoppingCart className="w-8 h-8" />
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <motion.nav 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm border-b border-gray-200 z-50"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex-shrink-0">
              <motion.span 
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"
              >
                Sri Ram
              </motion.span>
            </div>
            
            {/* Desktop Navigation */}
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-8">
                {['home', 'about', 'projects', 'internship', 'resume', 'contact'].map((section) => (
                  <motion.button
                    key={section}
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 * ['home', 'about', 'projects', 'internship', 'resume', 'contact'].indexOf(section) }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => scrollToSection(section)}
                    className={`px-3 py-2 text-sm font-medium transition-colors duration-200 capitalize ${
                      activeSection === section
                        ? 'text-blue-600 border-b-2 border-blue-600'
                        : 'text-gray-700 hover:text-blue-600'
                    }`}
                  >
                    {section === 'internship' ? 'Experience' : section}
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="p-2 rounded-md text-gray-700 hover:text-blue-600 transition-colors"
              >
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </motion.button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ 
            height: isMenuOpen ? 'auto' : 0, 
            opacity: isMenuOpen ? 1 : 0 
          }}
          transition={{ duration: 0.3 }}
          className="md:hidden bg-white border-t border-gray-200 overflow-hidden"
        >
          {isMenuOpen && (
            <div className="px-2 pt-2 pb-3 space-y-1">
              {['home', 'about', 'projects', 'internship', 'resume', 'contact'].map((section) => (
                <motion.button
                  key={section}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: 0.1 * ['home', 'about', 'projects', 'internship', 'resume', 'contact'].indexOf(section) }}
                  whileHover={{ scale: 1.02, x: 5 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => scrollToSection(section)}
                  className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-blue-600 capitalize w-full text-left transition-colors"
                >
                  {section === 'internship' ? 'Experience' : section}
                </motion.button>
              ))}
            </div>
          )}
        </motion.div>
      </motion.nav>

      {/* Hero Section */}
      <section id="home" className="pt-16 min-h-screen flex items-center bg-gradient-to-br from-blue-50 via-white to-purple-50">
        <motion.div
          style={{ y: backgroundY }}
          className="absolute inset-0 opacity-10"
        >
          <div className="absolute top-20 left-10 w-72 h-72 bg-blue-300 rounded-full mix-blend-multiply filter blur-xl animate-pulse"></div>
          <div className="absolute top-40 right-10 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl animate-pulse delay-1000"></div>
          <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl animate-pulse delay-2000"></div>
        </motion.div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <AnimatedSection direction="left" delay={0.2}>
              <div className="text-center lg:text-left">
                <motion.h1 
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                  className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6"
                >
                Hi, I'm{' '}
                  <motion.span 
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.5 }}
                    className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"
                  >
                  Sri Ram
                  </motion.span>
                </motion.h1>
                <motion.p 
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.6 }}
                  className="text-xl sm:text-2xl text-gray-600 mb-8 leading-relaxed"
                >
                Full Stack Developer & Software Engineer
                </motion.p>
                <motion.p 
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.7 }}
                  className="text-lg text-gray-500 mb-10 max-w-2xl"
                >
                Passionate about creating innovative solutions through code. Experienced in building 
                scalable web applications, AI-powered systems, and user-centric digital experiences.
                </motion.p>
              
                <motion.div 
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.8 }}
                  className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
                >
                  <motion.a
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                  href="https://github.com/Sriram-sriram-sri-student--library-management.git"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-8 py-3 bg-gray-900 text-white font-medium rounded-lg hover:bg-gray-800 transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-xl"
                  >
                  <Github className="w-5 h-5 mr-2" />
                  View My Work
                  </motion.a>
                  <motion.button
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                  onClick={() => scrollToSection('contact')}
                  className="inline-flex items-center px-8 py-3 border-2 border-blue-600 text-blue-600 font-medium rounded-lg hover:bg-blue-600 hover:text-white transition-all duration-200 transform hover:scale-105"
                  >
                  Get In Touch
                  </motion.button>
                </motion.div>
              </div>
            </AnimatedSection>
            
            <AnimatedSection direction="right" delay={0.4}>
              <div className="flex justify-center lg:justify-end">
                <div className="relative">
                  <motion.div 
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ duration: 1, delay: 0.5, type: "spring", stiffness: 100 }}
                    whileHover={{ scale: 1.05, rotate: 5 }}
                    className="w-80 h-80 rounded-full overflow-hidden shadow-2xl ring-8 ring-white"
                  >
                  <img
                    src="/public/7010113710.jpg"
                    alt="Sri Ram - Professional Photo"
                    className="w-full h-full object-cover"
                  />
                  </motion.div>
                  <motion.div 
                    initial={{ scale: 0, rotate: 180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ duration: 0.8, delay: 0.8, type: "spring", stiffness: 150 }}
                    whileHover={{ scale: 1.1, rotate: -5 }}
                    className="absolute -bottom-4 -right-4 w-24 h-24 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center shadow-lg"
                  >
                  <Code className="w-12 h-12 text-white" />
                  </motion.div>
                </div>
              </div>
            </AnimatedSection>
          </div>
          
          <div className="text-center mt-16">
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1, repeat: Infinity, repeatType: "reverse", repeatDelay: 2 }}
              whileHover={{ scale: 1.2 }}
              onClick={() => scrollToSection('about')}
              className="animate-bounce text-gray-400 hover:text-blue-600 transition-colors"
            >
              <ChevronDown className="w-8 h-8" />
            </motion.button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <motion.h2 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-4xl font-bold text-gray-900 mb-4"
            >
              About Me
            </motion.h2>
            <motion.div 
              initial={{ width: 0 }}
              whileInView={{ width: 96 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto"
            ></motion.div>
          </AnimatedSection>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <AnimatedSection direction="left" delay={0.2}>
              <h3 className="text-2xl font-semibold text-gray-900 mb-6">
                Passionate Developer & Problem Solver
              </h3>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                I'm a dedicated software engineer with a strong foundation in full-stack development 
                and a passion for creating innovative solutions. My journey in technology has led me 
                to work on diverse projects ranging from AI-powered applications to comprehensive 
                management systems.
              </p>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                With expertise in modern web technologies, machine learning, and database management, 
                I enjoy tackling complex challenges and turning ideas into reality. I believe in 
                writing clean, efficient code and creating user experiences that make a difference.
              </p>
              
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                viewport={{ once: true }}
                className="grid grid-cols-2 gap-6"
              >
                <motion.div 
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="text-center p-4 bg-blue-50 rounded-lg"
                >
                  <motion.div 
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.6, type: "spring", stiffness: 200 }}
                    viewport={{ once: true }}
                    className="text-3xl font-bold text-blue-600 mb-2"
                  >
                    3+
                  </motion.div>
                  <div className="text-gray-600">Projects Completed</div>
                </motion.div>
                <motion.div 
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="text-center p-4 bg-purple-50 rounded-lg"
                >
                  <motion.div 
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.8, type: "spring", stiffness: 200 }}
                    viewport={{ once: true }}
                    className="text-3xl font-bold text-purple-600 mb-2"
                  >
                    5+
                  </motion.div>
                  <div className="text-gray-600">Technologies</div>
                </motion.div>
              </motion.div>
            </AnimatedSection>
            
            <AnimatedSection direction="right" delay={0.4}>
              <motion.div 
                whileHover={{ scale: 1.02, y: -5 }}
                className="bg-gray-50 p-6 rounded-xl"
              >
                <h4 className="text-xl font-semibold text-gray-900 mb-4">Technical Skills</h4>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <h5 className="font-medium text-gray-700 mb-2">Frontend</h5>
                    <ul className="text-gray-600 space-y-1">
                      <li>React</li>
                      <li>JavaScript</li>
                      <li>HTML/CSS</li>
                      <li>Bootstrap</li>
                    </ul>
                  </div>
                  <div>
                    <h5 className="font-medium text-gray-700 mb-2">Backend</h5>
                    <ul className="text-gray-600 space-y-1">
                      <li>Node.js</li>
                      <li>Python</li>
                      <li>Java</li>
                      <li>Spring Boot</li>
                    </ul>
                  </div>
                  <div>
                    <h5 className="font-medium text-gray-700 mb-2">Database</h5>
                    <ul className="text-gray-600 space-y-1">
                      <li>MySQL</li>
                      <li>MongoDB</li>
                    </ul>
                  </div>
                  <div>
                    <h5 className="font-medium text-gray-700 mb-2">Other</h5>
                    <ul className="text-gray-600 space-y-1">
                      <li>Machine Learning</li>
                      <li>TensorFlow</li>
                      <li>Flask</li>
                      <li>Express</li>
                    </ul>
                  </div>
                </div>
              </motion.div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <motion.h2 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-4xl font-bold text-gray-900 mb-4"
            >
              Featured Projects
            </motion.h2>
            <motion.div 
              initial={{ width: 0 }}
              whileInView={{ width: 96 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mb-6"
            ></motion.div>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
              className="text-xl text-gray-600 max-w-3xl mx-auto"
            >
              Here are some of my recent projects that showcase my skills in full-stack development, 
              AI integration, and system design.
            </motion.p>
          </AnimatedSection>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <AnimatedSection
                key={index}
                delay={0.2 * index}
                direction="up"
              >
                <motion.div
                  whileHover={{ 
                    y: -10, 
                    scale: 1.02,
                    boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)"
                  }}
                  transition={{ duration: 0.3 }}
                  className="bg-white rounded-xl shadow-lg overflow-hidden group cursor-pointer"
                >
                  <div className="p-8">
                    <div className="flex items-center mb-6">
                      <motion.div 
                        whileHover={{ scale: 1.1, rotate: 5 }}
                        className="p-3 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg text-white"
                      >
                      {project.icon}
                      </motion.div>
                      <h3 className="text-xl font-bold text-gray-900 ml-4">{project.title}</h3>
                    </div>
                  
                    <p className="text-gray-600 mb-6 leading-relaxed">
                      {project.description}
                    </p>
                  
                    <div className="mb-6">
                      <h4 className="text-sm font-semibold text-gray-700 mb-3">Technologies Used:</h4>
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech, techIndex) => (
                          <motion.span
                            key={techIndex}
                            initial={{ opacity: 0, scale: 0 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.3, delay: techIndex * 0.1 }}
                            whileHover={{ scale: 1.1 }}
                            viewport={{ once: true }}
                            className="px-3 py-1 bg-blue-100 text-blue-700 text-sm rounded-full font-medium"
                          >
                            {tech}
                          </motion.span>
                        ))}
                      </div>
                    </div>
                  
                    <motion.a
                      whileHover={{ x: 5 }}
                      href="https://github.com/Sriram-sriram-sri-student--library-management.git"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center text-blue-600 hover:text-blue-800 font-medium transition-colors group"
                    >
                      View Project
                      <motion.div
                        whileHover={{ x: 3 }}
                        transition={{ duration: 0.2 }}
                      >
                        <ExternalLink className="w-4 h-4 ml-2" />
                      </motion.div>
                    </motion.a>
                  </div>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Internship Experience Section */}
      <section id="internship" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <motion.h2 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-4xl font-bold text-gray-900 mb-4"
            >
              Internship Experience
            </motion.h2>
            <motion.div 
              initial={{ width: 0 }}
              whileInView={{ width: 96 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mb-6"
            ></motion.div>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
              className="text-xl text-gray-600 max-w-3xl mx-auto"
            >
              Professional experience gained through hands-on internship in full-stack development 
              and software engineering.
            </motion.p>
          </AnimatedSection>
          
          <div className="max-w-4xl mx-auto">
            <AnimatedSection delay={0.2}>
              <motion.div 
                whileHover={{ 
                  y: -5, 
                  scale: 1.02,
                  boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.15)"
                }}
                transition={{ duration: 0.3 }}
                className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-xl transition-shadow duration-300"
              >
                <div className="p-8">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
                    <div className="mb-4 md:mb-0">
                      <motion.h3 
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5 }}
                        viewport={{ once: true }}
                        className="text-2xl font-bold text-gray-900 mb-2"
                      >
                        Full Stack Developer Intern
                      </motion.h3>
                      <motion.div 
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        viewport={{ once: true }}
                        className="flex flex-col sm:flex-row sm:items-center text-gray-600"
                      >
                        <span className="font-semibold text-blue-600 text-lg">CopterCode</span>
                        <span className="hidden sm:inline mx-2">•</span>
                        <span>IIT Madras Research Park, Chennai</span>
                      </motion.div>
                    </div>
                    <motion.div 
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: 0.2 }}
                      viewport={{ once: true }}
                      className="flex-shrink-0"
                    >
                      <span className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-blue-100 to-purple-100 text-blue-800 text-sm font-medium rounded-full">
                        July 2025 (1 Month)
                      </span>
                    </motion.div>
                  </div>
                  
                  <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    viewport={{ once: true }}
                    className="space-y-4"
                  >
                    <h4 className="text-lg font-semibold text-gray-800 mb-4">Key Responsibilities & Achievements:</h4>
                    <div className="grid grid-cols-1 gap-4">
                      {[
                        "Built frontend and backend components of web applications.",
                        "Designed user-friendly interfaces and developed scalable backend services.",
                        "Integrated databases, APIs, and third-party services.",
                        "Debugged, tested, and optimized code for performance and reliability.",
                        "Collaborated with R&D teams on live projects in Full-Stack & Software Development."
                      ].map((item, index) => (
                        <motion.div 
                          key={index}
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                          viewport={{ once: true }}
                          className="flex items-start group"
                        >
                          <div className="flex-shrink-0 w-2 h-2 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full mt-2 mr-4 group-hover:scale-125 transition-transform duration-200"></div>
                          <p className="text-gray-700 leading-relaxed">{item}</p>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                  
                  <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.8 }}
                    viewport={{ once: true }}
                    className="mt-8 pt-6 border-t border-gray-200"
                  >
                    <div className="flex flex-wrap gap-3">
                      <span className="text-sm font-medium text-gray-600 mb-2 w-full">Technologies & Skills:</span>
                      {["Full-Stack Development", "Frontend Development", "Backend Services", "Database Integration", "API Development", "Code Optimization", "Team Collaboration"].map((skill, index) => (
                        <motion.span
                          key={index}
                          initial={{ opacity: 0, scale: 0 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.3, delay: 0.9 + index * 0.05 }}
                          whileHover={{ scale: 1.05 }}
                          viewport={{ once: true }}
                          className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full font-medium hover:bg-blue-100 hover:text-blue-700 transition-colors duration-200"
                        >
                          {skill}
                        </motion.span>
                      ))}
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Resume Section */}
      <section id="resume" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <motion.h2 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-4xl font-bold text-gray-900 mb-4"
            >
              Resume
            </motion.h2>
            <motion.div 
              initial={{ width: 0 }}
              whileInView={{ width: 96 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mb-6"
            ></motion.div>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
              className="text-xl text-gray-600 max-w-3xl mx-auto"
            >
              Download my complete resume to learn more about my experience, education, and technical skills.
            </motion.p>
          </AnimatedSection>
          
          <div className="max-w-4xl mx-auto">
            <AnimatedSection delay={0.2}>
              <motion.div 
                whileHover={{ scale: 1.02, y: -5 }}
                className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-8 mb-12"
              >
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                <div>
                  <h3 className="text-2xl font-semibold text-gray-900 mb-4">Professional Resume</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    My comprehensive resume includes detailed information about my educational background, 
                    professional experience, technical skills, and project accomplishments. Perfect for 
                    recruiters and hiring managers.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4">
                    <motion.a
                      whileHover={{ scale: 1.05, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      href="/Sriram's resume.pdf"
                      download="Sri_Ram_Resume.pdf"
                      className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-medium rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-xl"
                    >
                      <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                      Download Resume
                    </motion.a>
                    <motion.a
                      whileHover={{ scale: 1.05, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      href="/Sriram's resume.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center px-6 py-3 border-2 border-blue-600 text-blue-600 font-medium rounded-lg hover:bg-blue-600 hover:text-white transition-all duration-200 transform hover:scale-105"
                    >
                      <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                      View Online
                    </motion.a>
                  </div>
                </div>
                
                <motion.div 
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="bg-white rounded-xl shadow-lg p-6"
                >
                  <h4 className="text-lg font-semibold text-gray-900 mb-4">Resume Highlights</h4>
                  <div className="space-y-4">
                    {[
                      { title: "Education", desc: "Computer Science Engineering background" },
                      { title: "Technical Skills", desc: "Full-stack development, AI/ML, Database management" },
                      { title: "Projects", desc: "AI Diet Planner, Student Management, E-commerce" },
                      { title: "Contact", desc: "Available for opportunities" }
                    ].map((item, index) => (
                      <motion.div 
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        viewport={{ once: true }}
                        className="flex items-start"
                      >
                      <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                      <div>
                        <h5 className="font-medium text-gray-800">{item.title}</h5>
                        <p className="text-gray-600 text-sm">{item.desc}</p>
                      </div>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              </div>
              </motion.div>
            </AnimatedSection>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { icon: "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z", title: "Professional Format", desc: "Clean, ATS-friendly design optimized for recruiters" },
                { icon: "M13 10V3L4 14h7v7l9-11h-7z", title: "Updated Content", desc: "Latest projects, skills, and achievements included" },
                { icon: "M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z", title: "PDF Format", desc: "High-quality PDF ready for printing and sharing" }
              ].map((feature, index) => (
                <AnimatedSection key={index} delay={0.4 + index * 0.1}>
                  <motion.div 
                    whileHover={{ scale: 1.05, y: -10 }}
                    className="bg-white rounded-xl shadow-lg p-6 text-center hover:shadow-xl transition-shadow"
                  >
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                      <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={feature.icon} />
                  </svg>
                </div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h3>
                    <p className="text-gray-600 text-sm">{feature.desc}</p>
                  </motion.div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <motion.h2 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-4xl font-bold text-gray-900 mb-4"
            >
              Get In Touch
            </motion.h2>
            <motion.div 
              initial={{ width: 0 }}
              whileInView={{ width: 96 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mb-6"
            ></motion.div>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
              className="text-xl text-gray-600 max-w-3xl mx-auto"
            >
              I'm always open to discussing new opportunities, collaborations, or just having a chat about technology.
            </motion.p>
          </AnimatedSection>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <AnimatedSection direction="left" delay={0.2}>
              <h3 className="text-2xl font-semibold text-gray-900 mb-8">Contact Information</h3>
              
              <div className="space-y-6">
                {[
                  { href: "tel:7010113710", icon: Phone, title: "Phone", info: "7010113710", bg: "bg-blue-600" },
                  { href: "mailto:sriramcet@gmail.com", icon: Mail, title: "Email", info: "sriramcet@gmail.com", bg: "bg-blue-600" },
                  { href: "https://www.linkedin.com/in/sri-ram-a93376255", icon: Linkedin, title: "LinkedIn", info: "Connect with me", bg: "bg-blue-600" },
                  { href: "https://github.com/Sriram-sriram-sri-student--library-management.git", icon: Github, title: "GitHub", info: "View my repositories", bg: "bg-gray-900" }
                ].map((contact, index) => (
                  <motion.a
                    key={index}
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    whileHover={{ scale: 1.02, x: 5 }}
                    viewport={{ once: true }}
                  href="tel:7010113710"
                  className="flex items-center p-6 bg-gray-50 rounded-xl hover:bg-blue-50 transition-colors group"
                  >
                    <motion.div 
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      className={`p-3 ${contact.bg} rounded-lg text-white`}
                    >
                      <contact.icon className="w-6 h-6" />
                    </motion.div>
                    <div className="ml-4">
                      <h4 className="text-lg font-semibold text-gray-900">{contact.title}</h4>
                      <p className="text-gray-600">{contact.info}</p>
                    </div>
                  </motion.a>
                ))}
              </div>
            </AnimatedSection>
            
            <AnimatedSection direction="right" delay={0.4}>
              <ContactForm />
            </AnimatedSection>
          </div>
          
          <AnimatedSection delay={0.6}>
            <motion.div 
              whileHover={{ scale: 1.02, y: -5 }}
              className="mt-16 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl p-8 text-white text-center"
            >
              <h3 className="text-2xl font-semibold mb-6">Let's Work Together</h3>
              <p className="text-blue-100 mb-8 leading-relaxed max-w-2xl mx-auto">
                I'm currently available for freelance projects and full-time opportunities. 
                Whether you have a project in mind or just want to connect, I'd love to hear from you.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                {[
                  "Available for remote work",
                  "Open to new opportunities", 
                  "Quick response time"
                ].map((item, index) => (
                  <motion.div 
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="flex items-center justify-center"
                  >
                    <div className="w-2 h-2 bg-white rounded-full mr-3"></div>
                    <span className="text-blue-100">{item}</span>
                  </motion.div>
                ))}
              </div>
              
              <div className="pt-8 border-t border-blue-400">
                <motion.p 
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ duration: 0.6, delay: 0.8 }}
                  viewport={{ once: true }}
                  className="text-blue-100 text-sm"
                >
                "The best way to predict the future is to create it." - Peter Drucker
                </motion.p>
              </div>
            </motion.div>
          </AnimatedSection>
        </div>
      </section>

      {/* Footer */}
      <motion.footer 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="bg-gray-900 text-white py-12"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="flex justify-center space-x-6 mb-8"
            >
              {[
                { href: "https://github.com/Sriram-sriram-sri-student--library-management.git", icon: Github },
                { href: "https://www.linkedin.com/in/sri-ram-a93376255", icon: Linkedin },
                { href: "mailto:sriramcet@gmail.com", icon: Mail }
              ].map((social, index) => (
                <motion.a
                  key={index}
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                  whileHover={{ scale: 1.2, y: -5 }}
                  viewport={{ once: true }}
                href="https://github.com/Sriram-sriram-sri-student--library-management.git"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-gray-800 rounded-full hover:bg-gray-700 transition-colors"
                >
                  <social.icon className="w-6 h-6" />
                </motion.a>
              ))}
            </motion.div>
            
            <motion.p 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              viewport={{ once: true }}
              className="text-gray-400 mb-4"
            >
              © 2025 Sri Ram. All rights reserved.
            </motion.p>
            <motion.p 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              viewport={{ once: true }}
              className="text-gray-500 text-sm"
            >
              Built with React, TypeScript, and Tailwind CSS
            </motion.p>
          </div>
        </div>
      </motion.footer>
    </div>
  );
}

export default App;