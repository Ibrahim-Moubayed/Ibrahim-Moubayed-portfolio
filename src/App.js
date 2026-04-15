// App.js
import React, { useState, useEffect } from 'react';
import { motion, useAnimation, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion';
import {
  Code2, Globe, MapPin, Phone, Briefcase, Calendar,
  Github, Linkedin, Twitter, ArrowRight, Star, Layers, Smartphone, ShoppingCart, Activity, FileText, Instagram
} from 'lucide-react';

// Cursor follower component
const CursorFollower = () => {
  const mouseX = useMotionValue(-200);
  const mouseY = useMotionValue(-200);
  const springX = useSpring(mouseX, { stiffness: 300, damping: 30 });
  const springY = useSpring(mouseY, { stiffness: 300, damping: 30 });

  useEffect(() => {
    const move = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener('mousemove', move);
    return () => window.removeEventListener('mousemove', move);
  }, [mouseX, mouseY]);

  return (
    <motion.div
      style={{ x: springX, y: springY }}
      className="fixed w-6 h-6 md:w-8 md:h-8 rounded-full border-2 border-blue-500 pointer-events-none z-50 transform -translate-x-1/2 -translate-y-1/2"
    />
  );
};

const App = () => {
  const [language, setLanguage] = useState('en');
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const { scrollYProgress } = useScroll();
  const glowOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.2, 0.5, 0.2]);
  const controls = useAnimation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sections = ['home','about','skills','experience','projects','contact'];
    const onScroll = () => {
      const offset = 120;
      let closestId = sections[0];
      let closestDist = Infinity;
      for (const id of sections) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        const dist = Math.abs(rect.top - offset);
        if (dist < closestDist) {
          closestDist = dist;
          closestId = id;
        }
      }
      setActiveSection(closestId);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'en' ? 'ar' : 'en');
    document.documentElement.dir = language === 'en' ? 'rtl' : 'ltr';
    document.documentElement.lang = language === 'en' ? 'ar' : 'en';
  };

  // Translations
  const t = {
    en: {
      nav: ['Home','About', 'Skills', 'Experience', 'Projects', 'Contact'],
      hero: {
        badge: 'SOFTWARE ENGINEER',
        name: 'Ibrahim Hasan Moubayed',
        desc: 'A software engineer specializing in building high-quality digital experiences — turning ideas into real products that make a difference.',
        location: 'Damascus, Syria',
        phone: '+963952145657',
        available: 'Available for Work',
        age: 'Age 26',
        callBtn: 'Call Now',
        workBtn: 'My Work'
      },
      about: {
        title: 'Who Am I?',
        text: 'A young software engineer from Damascus, 26 years old, I believe code is not just commands — it is a language that shapes the future. I specialize in building high-performance web and mobile applications, with a deep interest in user experience and interface aesthetics. I work with Agile methodology and believe in the power of collaboration, clean code, and creative solutions to complex problems.'
      },
      skills: { title: 'Technical Expertise' },
      projects: { title: 'Featured Projects' },
      contact: { title: "Let's Build Something Great", sub: 'Have an idea? I am here to bring it to life. Get in touch with me now.' }
    },
    ar: {
      nav: ['الرئيسية','عن المطور', 'المهارات', 'الخبرات', 'المشاريع', 'اتصل بي'],
      hero: {
        badge: 'مهندس برمجيات',
        name: 'ابراهيم حسن مبيض',
        desc: 'مهندس برمجيات متخصص في بناء تجارب رقمية عالية الجودة — تحويل الأفكار إلى منتجات حقيقية تحدث فرقًا.',
        location: 'دمشق، سوريا',
        phone: '+٩٦٣٩٥٢١٤٥٦٥٧',
        available: 'متاح للعمل',
        age: 'العمر ٢٦',
        callBtn: 'اتصل الآن',
        workBtn: 'أعمالي'
      },
      about: {
        title: 'من أنا؟',
        text: 'مهندس برمجيات شاب من دمشق، عمري ٢٦ عاماً، أؤمن بأن الكود ليس مجرد أوامر — بل لغة تشكل المستقبل. أتخصص في بناء تطبيقات الويب والجوال عالية الأداء، مع اهتمام عميق بتجربة المستخدم وجماليات الواجهة. أعمل وفق منهجية Agile وأؤمن بقوة التعاون والكود النظيف والحلول الإبداعية للمشكلات المعقدة.'
      },
      skills: { title: 'الخبرات التقنية' },
      projects: { title: 'المشاريع المميزة' },
      contact: { title: 'لنبنِ شيئاً رائعاً', sub: 'هل لديك فكرة؟ أنا هنا لتحقيقها. تواصل معي الآن.' }
    }
  };

  const skillsData = [
    { name: 'React / Next.js', proficiency: 92, logoImage: 'https://cdn.jsdelivr.net/npm/simple-icons@v10/icons/react.svg', gradient: 'from-cyan-400 to-blue-500', color: 'text-cyan-400' },
    { name: 'Node.js', proficiency: 88, logoImage: 'https://cdn.jsdelivr.net/npm/simple-icons@v10/icons/nodedotjs.svg', gradient: 'from-lime-400 to-green-500', color: 'text-lime-400' },
    { name: 'Laravel', proficiency: 85, logoImage: 'https://cdn.jsdelivr.net/npm/simple-icons@v10/icons/laravel.svg', gradient: 'from-rose-400 to-red-500', color: 'text-rose-400' },
    { name: 'Python', proficiency: 82, logoImage: 'https://cdn.jsdelivr.net/npm/simple-icons@v10/icons/python.svg', gradient: 'from-amber-400 to-yellow-600', color: 'text-amber-400' },
    { name: 'Docker / AWS', proficiency: 78, logoImage: 'https://cdn.jsdelivr.net/npm/simple-icons@v10/icons/docker.svg', gradient: 'from-rose-400 to-red-500', color: 'text-rose-400' },
    { name: 'React Native', proficiency: 75, logoImage: 'https://cdn.jsdelivr.net/npm/simple-icons@v10/icons/react.svg', gradient: 'from-blue-500 to-sky-500', color: 'text-sky-400' },
    { name: 'Flutter', proficiency: 78, logoImage: 'https://cdn.jsdelivr.net/npm/simple-icons@v10/icons/flutter.svg', gradient: 'from-blue-500 to-cyan-400', color: 'text-sky-400' },
    { name: 'Cyber Security', proficiency: 70, logoImage: 'https://cdn.jsdelivr.net/npm/simple-icons@v10/icons/owasp.svg', gradient: 'from-indigo-500 to-slate-700', color: 'text-indigo-400' }
  ];

  const projectsData = [
    { id: '01', title: 'Project Management Platform', desc: 'A full-featured web app for managing projects and teams efficiently, with a real-time analytics dashboard.', tech: ['React', 'Node.js', 'PostgreSQL'], icon: <Layers size={24} />, iconColor: 'text-blue-400', tagClass: 'bg-blue-500/10 text-blue-400', btnClass: 'bg-blue-600 hover:bg-blue-700 text-white' },
    { id: '02', title: 'E-Commerce Application', desc: 'A complete online shopping platform with a secure payment system, admin dashboard, and seamless user experience.', tech: ['Next.js', 'Stripe', 'MongoDB'], icon: <ShoppingCart size={24} />, iconColor: 'text-violet-400', tagClass: 'bg-violet-500/10 text-violet-300', btnClass: 'bg-violet-500 hover:bg-violet-600 text-white' },
    { id: '03', title: 'Health & Fitness Mobile App', desc: 'A mobile app for tracking health and fitness with smart sensor device integration and ML recommendations.', tech: ['React Native', 'Firebase', 'ML'], icon: <Activity size={24} />, iconColor: 'text-amber-400', tagClass: 'bg-amber-500/10 text-amber-400', btnClass: 'bg-amber-500 hover:bg-amber-600 text-white' },
    { id: '04', title: 'Content Management System', desc: 'A custom CMS enabling easy digital content management with multi-language support and role-based access.', tech: ['Vue.js', 'GraphQL', 'Docker'], icon: <FileText size={24} />, iconColor: 'text-emerald-400', tagClass: 'bg-emerald-500/10 text-emerald-400', btnClass: 'bg-emerald-500 hover:bg-emerald-600 text-white' }
  ];

  const experiencesData = [
    {
      years: '2024 — Present',
      title: 'Senior Software Engineer',
      company: 'Advanced Technologies Co.',
      type: 'Full-Time',
      description: 'Led a development team to build a full SaaS platform, designed microservices architecture, and improved application performance by 40%.',
      tags: ['React','AWS','Microservices']
    },
    {
      years: '2022 — 2024',
      title: 'Frontend Developer',
      company: 'Digital Solutions Co.',
      type: 'Full-Time',
      description: 'Built responsive interfaces and optimized client-side performance across multiple products.',
      tags: ['Vue','TypeScript','CSS']
    },
    {
      years: '2021 — 2022',
      title: 'Mobile App Developer',
      company: 'Tech Innovation Co.',
      type: 'Contract',
      description: 'Developed cross-platform mobile apps and integrated native modules for improved UX.',
      tags: ['React Native','Flutter']
    }
  ];

  const [selectedExp, setSelectedExp] = useState(0);

  return (
    <div className="bg-background text-white font-sans overflow-x-hidden">
      {/* Animated Blue Glow Circle */}
      <motion.div
        className="fixed top-1/4 -left-32 w-96 h-96 bg-blue-500 rounded-full blur-[120px] opacity-20 pointer-events-none z-0"
        style={{ opacity: glowOpacity }}
        animate={{ scale: [1, 1.2, 1], opacity: [0.15, 0.25, 0.15] }}
        transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
      />

      {/* Cursor follower (circular) */}
      <CursorFollower />
      
      {/* Navbar */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-card/80 backdrop-blur-xl border-b border-gray-800' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="text-2xl font-bold">
            I<span className="text-blue-500">H</span>M .
          </motion.div>
          <div className="hidden md:flex gap-8">
            {t[language].nav.map((item, idx) => {
              const ids = ['home','about','skills','experience','projects','contact'];
              const id = ids[idx];
              const isActive = activeSection === id;
              const handleClick = (e) => {
                e.preventDefault();
                const el = document.getElementById(id);
                const nav = document.querySelector('nav');
                const navHeight = nav ? nav.offsetHeight : 80;
                if (el) {
                  const top = el.getBoundingClientRect().top + window.scrollY - navHeight - 10;
                  window.scrollTo({ top, behavior: 'smooth' });
                }
              };
              return (
                <motion.a key={idx} href={`#${id}`} onClick={handleClick} whileHover={{ scale: 1.03 }} className={`transition ${isActive ? 'bg-blue-600 text-white px-4 py-2 rounded-full hover:bg-blue-700' : 'text-white hover:text-blue-400'}`}>
                  {item}
                </motion.a>
              )
            })}
          </div>
          {/* Language Toggle Button - مطابق للصورة */}
          <motion.button
            onClick={toggleLanguage}
            whileHover={{ scale: 1.05, boxShadow: "0 0 15px rgba(59,130,246,0.5)" }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 bg-gray-800/80 backdrop-blur-sm border border-gray-700 rounded-full px-4 py-2 text-sm font-medium hover:border-blue-500 transition-all duration-300"
          >
            <Globe size={16} className="text-blue-400" />
            <span className="w-8 text-center">{language === 'en' ? 'EN' : 'عربي'}</span>
            <motion.div
              className="w-1.5 h-1.5 rounded-full bg-blue-500"
              animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
            />
          </motion.button>
        </div>
      </nav>

      <main className="pt-24">
        {/* Hero Section */}
        <section id="home" className="max-w-7xl mx-auto px-6 py-12 md:py-20">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="relative z-10">
              <span className="inline-block px-4 py-1.5 rounded-full bg-transparent text-blue-400 text-sm font-semibold mb-6 border-l-4 border-blue-500/60">
                {t[language].hero.badge}
              </span>
              <h1 className="text-6xl md:text-8xl font-extrabold leading-tight tracking-tight">
                {(() => {
                  const parts = t[language].hero.name.split(' ');
                  return (
                    <>
                      <span className="block text-white">{parts[0]}</span>
                      <span className="block outline-name">{parts[1]}</span>
                      <span className="block text-blue-500">{parts.slice(2).join(' ')}</span>
                    </>
                  );
                })()}
              </h1>
              <p className="text-gray-300 text-lg mt-6 max-w-lg leading-relaxed">{t[language].hero.desc}</p>

              <div className="flex flex-wrap gap-4 mt-8 items-center">
                <div className="flex items-center gap-2 bg-card px-4 py-2 rounded-full border border-gray-700"><MapPin size={16} className="text-blue-400" /><span className="text-sm">{t[language].hero.location}</span></div>
                <div className="flex items-center gap-2 bg-card px-4 py-2 rounded-full border border-gray-700"><Phone size={16} className="text-blue-400" /><span className="text-sm">{t[language].hero.phone}</span></div>
                <div className="flex items-center gap-2 bg-emerald-700/20 text-emerald-300 px-4 py-2 rounded-full border border-emerald-700"><Briefcase size={16} /><span className="text-sm">{t[language].hero.available}</span></div>
              </div>

              <div className="flex gap-4 mt-8">
                <motion.a href="#contact" whileHover={{ scale: 1.03 }} className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-full font-semibold transition flex items-center gap-3"><Phone size={16}/> {t[language].hero.callBtn}</motion.a>
                <motion.a href="#projects" whileHover={{ scale: 1.03 }} className="border border-gray-700 hover:bg-gray-800 px-6 py-3 rounded-full font-semibold transition flex items-center gap-2">{t[language].hero.workBtn} <ArrowRight size={18} /></motion.a>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6 }} className="relative flex justify-center items-start">
              <div className="relative w-80 md:w-96 lg:w-[420px] h-[480px]">
                {/* inner masked image to keep rounded corners */}
                <div className="absolute inset-0 rounded-2xl overflow-hidden border border-blue-500/10">
                  <img src="/images/profile.jpg" alt="profile" className="w-full h-full object-cover block" />
                </div>

                {/* corner lines placed outside the image container */}
                <div className="absolute -top-4 -left-4 w-10 h-10 pointer-events-none">
                  <div className="absolute top-0 left-0 w-8 h-0 border-t-2 border-blue-500"></div>
                  <div className="absolute top-0 left-0 w-0 h-8 border-l-2 border-blue-500"></div>
                </div>
                <div className="absolute -bottom-4 -right-4 w-10 h-10 pointer-events-none">
                  <div className="absolute bottom-0 right-0 w-8 h-0 border-b-2 border-blue-500"></div>
                  <div className="absolute bottom-0 right-0 w-0 h-8 border-r-2 border-blue-500"></div>
                </div>

                {/* Exp pill top-right */}
                <div className="absolute -top-3 right-6 bg-blue-900/80 text-blue-200 px-3 py-2 rounded-2xl border border-blue-700 shadow-lg text-sm">
                  <div className="text-xs">Exp.</div>
                  <div className="text-xl font-bold">4<span className="text-white">+</span></div>
                  <div className="text-xs text-blue-300">Years</div>
                </div>

                {/* Age card bottom-left */}
                <div className="absolute -bottom-6 left-6 bg-card p-4 rounded-2xl border border-gray-700 shadow-2xl w-28">
                  <div className="text-xs text-gray-400">Age</div>
                  <div className="text-2xl font-bold text-blue-400">26</div>
                  <div className="text-xs text-gray-400">Years of passion</div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="max-w-7xl mx-auto px-6 py-28">
          <motion.div whileInView={{ opacity: 1, y: 0 }} initial={{ opacity: 0, y: 30 }} transition={{ duration: 0.6 }} viewport={{ once: true }}>
            <div className="grid md:grid-cols-2 gap-8 items-start">
              <div>
                <div className="mb-4 text-sm text-blue-400 font-medium">01 / ABOUT</div>
                <h2 className="text-5xl md:text-6xl font-extrabold mb-6"><span className="block">Who</span><span className="block text-blue-500">Am I?</span></h2>
                <div>
                  <p className="text-gray-300 leading-relaxed text-lg">{t[language].about.text}</p>
                    <div className="flex gap-4 mt-6">
                      <a href="https://github.com/Ibrahim-Moubayed" target="_blank" rel="noopener noreferrer" className="w-10 h-10 flex items-center justify-center rounded-2xl border border-gray-700 text-gray-500 hover:text-blue-400 transition bg-card/20">
                        <Github size={16} />
                      </a>
                      <a href="https://www.instagram.com/ibrahim__moubayed?igsh=MXN2d3RxbHVkbTJ4eg==" target="_blank" rel="noopener noreferrer" className="w-10 h-10 flex items-center justify-center rounded-2xl border border-gray-700 text-gray-500 hover:text-blue-400 transition bg-card/20">
                        <Instagram size={16} />
                      </a>
                      <a href="#" className="w-10 h-10 flex items-center justify-center rounded-2xl border border-gray-700 text-gray-500 hover:text-blue-400 transition bg-card/20">
                        <Linkedin size={16} />
                      </a>
                      <a href="#" className="w-10 h-10 flex items-center justify-center rounded-2xl border border-gray-700 text-gray-500 hover:text-blue-400 transition bg-card/20">
                        <Twitter size={16} />
                      </a>
                    </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-8 md:mt-28 lg:mt-36 md:ml-12 lg:ml-20">
                <div className="bg-card p-6 rounded-2xl border border-gray-800 text-center">
                  <div className="text-3xl font-bold text-blue-400">4+</div>
                  <div className="text-sm text-gray-400">Years Exp.</div>
                </div>
                <div className="bg-card p-6 rounded-2xl border border-gray-800 text-center">
                  <div className="text-3xl font-bold text-blue-400">30+</div>
                  <div className="text-sm text-gray-400">Projects Done</div>
                </div>
                <div className="bg-card p-6 rounded-2xl border border-gray-800 text-center">
                  <div className="text-3xl font-bold text-blue-400">20+</div>
                  <div className="text-sm text-gray-400">Happy Clients</div>
                </div>
                <div className="bg-card p-6 rounded-2xl border border-gray-800 text-center">
                  <div className="text-3xl font-bold text-blue-400">8+</div>
                  <div className="text-sm text-gray-400">Technologies</div>
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        {/* Skills Section - Technical Expertise with colored progress bars */}
        <section id="skills" className="max-w-7xl mx-auto px-6 py-28">
          <motion.div whileInView={{ opacity: 1, y: 0 }} initial={{ opacity: 0, y: 30 }} transition={{ duration: 0.6 }} viewport={{ once: true }}>
            <div className="mb-6">
              <div className="mb-4 text-sm text-blue-400 font-medium">02 / SKILLS</div>
              <h2 className="text-6xl md:text-7xl font-extrabold leading-tight">
                <span className="block text-white">Technical</span>
                <span className="block text-blue-500">Expertise</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {skillsData.map((skill, idx) => (
                <motion.div
                  key={idx}
                  whileHover={{ scale: 1.02 }}
                  className="bg-card rounded-2xl p-6 border border-gray-800 transition-all duration-300 relative overflow-hidden"
                >
                  <div className="flex justify-between items-center mb-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center bg-gradient-to-br ${skill.gradient} text-black/10`}> 
                        {skill.logoImage ? (
                          <img src={skill.logoImage} alt={`${skill.name} logo`} className="w-6 h-6 object-contain" />
                        ) : (
                          <span className="text-white">{skill.icon}</span>
                        )}
                      </div>
                      <div className="font-semibold text-white">{skill.name}</div>
                    </div>
                    <div className={`font-bold ${skill.color}`}>{skill.proficiency}%</div>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-3 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.proficiency}%` }}
                      transition={{ duration: 1, delay: idx * 0.05 }}
                      className={`h-3 rounded-full bg-gradient-to-r ${skill.gradient}`}
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* Experience / Career Timeline Section */}
        <section id="experience" className="max-w-7xl mx-auto px-6 py-28">
          <motion.div whileInView={{ opacity: 1, y: 0 }} initial={{ opacity: 0, y: 30 }} transition={{ duration: 0.6 }} viewport={{ once: true }}>
            <div className="mb-6">
              <div className="mb-4 text-sm text-blue-400 font-medium">03 / EXPERIENCE</div>
              <h2 className="text-6xl md:text-7xl font-extrabold leading-tight">
                <span className="block text-white">Career</span>
                <span className="block text-blue-500">Timeline</span>
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-8 items-start">
              <div className="space-y-6">
                {experiencesData.map((exp, i) => (
                  <button key={i} onClick={() => setSelectedExp(i)} className={`w-full text-left p-4 rounded-2xl border ${selectedExp===i ? 'border-blue-700 bg-blue-900/10' : 'border-gray-800'} transition` }>
                    <div className="text-xs text-gray-400">{exp.years}</div>
                    <div className="font-semibold text-lg mt-2 text-white">{exp.title}</div>
                    <div className="text-sm text-gray-400">{exp.company}</div>
                  </button>
                ))}
              </div>

              <div className="md:col-span-2">
                <div className="bg-card rounded-2xl p-8 border border-gray-800">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-2xl font-extrabold mb-1">{experiencesData[selectedExp].title}</h3>
                      <div className="text-blue-400 mb-4">{experiencesData[selectedExp].company}</div>
                    </div>
                    <div className="space-y-2 text-right">
                      <div className="text-xs text-gray-400 px-3 py-1 bg-gray-800 rounded-full">{experiencesData[selectedExp].years}</div>
                      <div className="text-xs text-blue-400 px-3 py-1 border border-blue-800 rounded-full">{experiencesData[selectedExp].type}</div>
                    </div>
                  </div>
                  <p className="text-gray-300 mt-6 mb-4">{experiencesData[selectedExp].description}</p>
                  <div className="flex flex-wrap gap-2">
                    {experiencesData[selectedExp].tags.map((tag, ti) => (
                      <span key={ti} className="px-3 py-1 border border-blue-700 text-blue-300 rounded-full text-sm">{tag}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="max-w-7xl mx-auto px-6 py-28">
          <motion.div whileInView={{ opacity: 1, y: 0 }} initial={{ opacity: 0, y: 30 }} transition={{ duration: 0.6 }} viewport={{ once: true }}>
            <div className="mb-6">
              <div className="mb-4 text-sm text-blue-400 font-medium">04 / PROJECTS</div>
              <h2 className="text-6xl md:text-7xl font-extrabold mb-6 leading-tight">
                {(() => {
                  const parts = t[language].projects.title.split(' ');
                  const last = parts.pop();
                  return (
                    <>
                      <span className="block text-white">{parts.join(' ')}</span>
                      <span className="block text-blue-500">{last}</span>
                    </>
                  );
                })()}
              </h2>
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              {projectsData.map((project, idx) => (
                <motion.div key={idx} whileHover={{ y: -8, borderColor: '#3b82f6' }} className="bg-card rounded-2xl p-6 border border-gray-800 transition-all duration-300">
                  <div className="flex justify-between items-start mb-4">
                    <div className="text-5xl font-black text-gray-700">{project.id}</div>
                    <div className={`${project.iconColor || 'text-blue-400'}`}>{project.icon}</div>
                  </div>
                  <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                  <p className="text-gray-400 text-sm mb-4">{project.desc}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.map((tech, i) => <span key={i} className={`${project.tagClass || 'bg-blue-500/10 text-blue-400'} rounded-full text-xs font-medium px-3 py-1`}>{tech}</span>)}
                  </div>
                  <div className="flex gap-4 mt-4 items-center">
                    <a href="#" className={`${project.btnClass || 'text-blue-400'} inline-flex items-center gap-3 px-6 py-3 rounded-full font-semibold transition`}>
                      <ArrowRight size={16} className="-rotate-45" />
                      <span>View Project</span>
                    </a>
                    <a href="#" className="inline-flex items-center gap-2 px-4 py-3 rounded-full border border-gray-800 bg-card text-gray-300 hover:text-white transition">
                      <Code2 size={16} />
                      <span className="text-sm">Code</span>
                    </a>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="max-w-7xl mx-auto px-6 py-28">
          <motion.div whileInView={{ opacity: 1, scale: 1 }} initial={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.6 }} viewport={{ once: true }} className="text-center">
            <div className="mb-6">
              <div className="mb-4 text-sm text-blue-400 font-medium">05 / CONTACT</div>
              <h2 className="text-5xl md:text-6xl font-extrabold mb-4">
                <span className="block">Let's Build</span>
                <span className="block text-blue-500">Something Great</span>
              </h2>
            </div>
            <p className="text-gray-300 mb-8">{t[language].contact.sub}</p>

            <div className="flex justify-center">
              <a href="tel:+963952145657" className="flex items-center justify-center gap-6 px-14 py-7 rounded-2xl border border-blue-700 hover:bg-blue-800/10 transition transform hover:scale-105 text-lg shadow-xl ring-1 ring-blue-800/20">
                <Phone size={20} className="text-blue-400" />
                <span className="text-2xl font-semibold tracking-wider">+963 952 145 657</span>
                <ArrowRight size={18} className="text-blue-400" />
              </a>
            </div>

            <div className="flex justify-center gap-8 mt-8 text-gray-500">
              <a href="https://github.com/Ibrahim-Moubayed" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-gray-500 hover:text-blue-400 transition">
                <Github size={18} />
                <span className="text-sm">GitHub</span>
              </a>
              <a href="https://www.instagram.com/ibrahim__moubayed?igsh=MXN2d3RxbHVkbTJ4eg==" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-gray-500 hover:text-blue-400 transition">
                <Instagram size={18} />
                <span className="text-sm">Instagram</span>
              </a>
              <a href="#" className="flex items-center gap-3 text-gray-500 hover:text-blue-400 transition">
                <Linkedin size={18} />
                <span className="text-sm">LinkedIn</span>
              </a>
              <a href="#" className="flex items-center gap-3 text-gray-500 hover:text-blue-400 transition">
                <Twitter size={18} />
                <span className="text-sm">Twitter</span>
              </a>
            </div>
          </motion.div>
        </section>
      </main>

      <footer className="text-center py-8 border-t border-gray-800 text-gray-500 text-sm">
        © 2026 Ibrahim Hasan Moubayed — All rights reserved.
      </footer>
    </div>
  );
};

export default App;