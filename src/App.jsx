import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, Sparkles, Play, Image as ImageIcon, Layers } from 'lucide-react';

export default function Portfolio3D() {
  const [scrollY, setScrollY] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState('All');

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const skills = [
    'DaVinci Resolve','Photoshop','After Effects','Premiere Pro',
    'Color Grading','Poster Design','Thumbnail Design','Video Editing',
    'Photo Manipulation','Brand Identity','Visual Storytelling','Cinematic Editing'
  ];

  const categories = ['All', 'Posters', 'Thumbnails', 'Photo Edits', 'Videos'];

  const items = [
    { title: 'Cinematic Movie Poster', category: 'Posters', image: 'https://placehold.co/1000x800/png?text=Upload+Poster+1' },
    { title: 'YouTube Viral Thumbnail', category: 'Thumbnails', image: 'https://placehold.co/1000x800/png?text=Upload+Thumbnail+1' },
    { title: 'GTA Style Photo Edit', category: 'Photo Edits', image: 'https://placehold.co/1000x800/png?text=Upload+Photo+Edit+1' },
    { title: 'Music Video Grade', category: 'Videos', image: 'https://placehold.co/1000x800/png?text=Upload+Video+Still+1' },
    { title: 'Luxury Brand Poster', category: 'Posters', image: 'https://placehold.co/1000x800/png?text=Upload+Poster+2' },
    { title: 'Gaming Thumbnail', category: 'Thumbnails', image: 'https://placehold.co/1000x800/png?text=Upload+Thumbnail+2' },
  ];

  const filtered = useMemo(
    () => (selectedCategory === 'All' ? items : items.filter((i) => i.category === selectedCategory)),
    [selectedCategory]
  );

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      <div className="fixed inset-0 -z-20 bg-black" />
      <div className="fixed inset-0 -z-10 bg-[radial-gradient(circle_at_20%_20%,rgba(0,255,255,0.12),transparent_25%),radial-gradient(circle_at_80%_10%,rgba(168,85,247,0.14),transparent_25%),radial-gradient(circle_at_50%_80%,rgba(59,130,246,0.10),transparent_30%)]" />

      <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden">
        {[
          { icon: '🎨', left: '8%', top: '18%' },
          { icon: '🎬', left: '85%', top: '22%' },
          { icon: '📸', left: '12%', top: '68%' },
          { icon: '🖌️', left: '82%', top: '72%' },
          { icon: '✨', left: '50%', top: '12%' }
        ].map((tool, i) => (
          <motion.div
            key={tool.icon + i}
            className="absolute text-4xl md:text-6xl opacity-20 select-none"
            style={{
              left: tool.left,
              top: tool.top,
              transform: `translateY(${scrollY * (0.03 + i * 0.005)}px)`
            }}
            animate={{ y: [0, -20, 0], rotate: [0, 8, -8, 0] }}
            transition={{ duration: 5 + i, repeat: Infinity, ease: 'easeInOut' }}
          >
            {tool.icon}
          </motion.div>
        ))}
      </div>

      <section className="min-h-screen flex items-center justify-center px-6 relative">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="max-w-7xl text-center"
        >
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 backdrop-blur-xl mb-8 text-cyan-300">
            <Sparkles className="w-4 h-4" />
            Cinematic Designer Portfolio
          </div>

          <h1 className="text-6xl md:text-9xl font-black leading-none tracking-tight">
            <span className="block text-white/90">HRISHIKESH</span>
            <span className="block bg-gradient-to-r from-cyan-300 via-blue-400 to-purple-400 bg-clip-text text-transparent">
              KARRU
            </span>
          </h1>

          <p className="mt-8 max-w-4xl mx-auto text-lg md:text-2xl text-white/65 leading-relaxed">
            Graphic Designer, Video Editor, and Color Grading Artist creating jaw-dropping visuals.
          </p>
        </motion.div>
      </section>

      <section className="px-6 py-28 max-w-7xl mx-auto">
        <h2 className="text-5xl md:text-7xl font-black text-center mb-16">Holographic Skills</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {skills.map((skill, i) => (
            <motion.div
              key={skill}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ rotateX: 10, rotateY: -10, y: -12, scale: 1.05 }}
              className="relative h-40 rounded-[2rem] border border-cyan-300/10 bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-2xl flex items-center justify-center text-center p-4"
            >
              <span className="font-semibold text-lg">{skill}</span>
            </motion.div>
          ))}
        </div>
      </section>

      <section id="portfolio" className="px-6 py-28 max-w-7xl mx-auto">
        <h2 className="text-5xl md:text-7xl font-black text-center mb-4">Portfolio Vault</h2>
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-5 py-2 rounded-full border transition ${
                selectedCategory === category
                  ? 'bg-white text-black border-white'
                  : 'bg-white/5 border-white/10 text-white/70 hover:bg-white/10'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">
          {filtered.map((item) => (
            <motion.div
              key={item.title}
              whileHover={{ y: -12 }}
              className="rounded-[2.5rem] overflow-hidden border border-white/10 bg-white/5 backdrop-blur-2xl"
            >
              <img src={item.image} alt={item.title} className="w-full aspect-[4/3] object-cover" />
              <div className="p-6">
                <div className="text-cyan-300 text-sm mb-2">{item.category}</div>
                <h3 className="text-2xl font-bold">{item.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="px-6 py-28 max-w-4xl mx-auto text-center">
        <h2 className="text-5xl md:text-7xl font-black mb-6">Let's Create Something Epic</h2>
        <div className="inline-flex flex-col gap-4 rounded-[2rem] border border-white/10 bg-white/5 backdrop-blur-2xl px-8 py-6">
          <div className="flex items-center justify-center gap-3"><Mail className="w-5 h-5 text-cyan-300" /> hrishikeshkarru83@gmail.com</div>
          <div className="flex items-center justify-center gap-3"><Phone className="w-5 h-5 text-cyan-300" /> +91 74167 16164</div>
        </div>
      </section>
    </div>
  );
}
