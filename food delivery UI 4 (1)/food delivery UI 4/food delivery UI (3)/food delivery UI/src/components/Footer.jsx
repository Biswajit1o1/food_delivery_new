import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Facebook, Twitter, Instagram, Youtube, Mail, Phone, MapPin, Briefcase } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const footerSections = [
    {
      title: 'Company',
      links: [
        { name: 'About Us', path: '/about' },
        { name: 'Careers', path: '/careers' },
        { name: 'Team', path: '/team' },
        { name: 'FoodDelivery One', path: '/one' },
      ],
    },
    {
      title: 'Contact Us',
      links: [
        { name: 'Help & Support', path: '/help' },
        { name: 'Partner with us', path: '/partner' },
        { name: 'Ride with us', path: '/ride' },
      ],
    },
    {
      title: 'Legal',
      links: [
        { name: 'Terms & Conditions', path: '/terms' },
        { name: 'Cookie Policy', path: '/cookies' },
        { name: 'Privacy Policy', path: '/privacy' },
      ],
    },
  ];

  const socialLinks = [
    { icon: <Facebook size={20} />, href: '#' },
    { icon: <Twitter size={20} />, href: '#' },
    { icon: <Instagram size={20} />, href: '#' },
    { icon: <Youtube size={20} />, href: '#' },
  ];

  return (
    <footer className="bg-gray-950 dark:bg-slate-950 text-gray-400 pt-32 pb-16 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-brand-orange/20 to-transparent" />
      
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-16 mb-24">
          {/* Brand Section */}
          <div className="lg:col-span-4">
            <Link to="/" className="flex items-center gap-4 mb-10 group">
              <div className="w-14 h-14 bg-brand-orange rounded-[20px] flex items-center justify-center text-white shadow-[0_15px_30px_rgba(252,128,25,0.2)] group-hover:rotate-12 transition-all duration-500">
                <Briefcase size={32} fill="currentColor" />
              </div>
              <div className="flex flex-col">
                <span className="text-3xl font-black tracking-tighter text-white uppercase leading-none">
                  BLINKBITE
                </span>
                <span className="text-[10px] font-black text-brand-orange tracking-[0.3em] uppercase mt-1.5 opacity-80">
                  Premium Delivery
                </span>
              </div>
            </Link>
            <p className="text-gray-500 dark:text-slate-500 mb-12 max-w-sm leading-relaxed font-bold italic text-sm tracking-tight">
              Revolutionizing food delivery with premium service, lightning-fast speed, and a curated selection of the finest local flavors.
            </p>
            <div className="flex items-center gap-4">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  whileHover={{ y: -8, scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-14 h-14 rounded-[20px] bg-white/5 border border-white/5 flex items-center justify-center transition-all hover:bg-brand-orange hover:text-white hover:border-brand-orange hover:shadow-[0_15px_30px_rgba(252,128,25,0.2)] text-gray-400"
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </div>

          {/* Links Sections */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-12">
            {footerSections.map((section) => (
              <div key={section.title}>
                <h4 className="text-white font-black mb-10 text-[11px] uppercase tracking-[0.3em] relative inline-block">
                  {section.title}
                  <div className="absolute -bottom-3 left-0 w-8 h-1 bg-brand-orange rounded-full" />
                </h4>
                <ul className="space-y-6">
                  {section.links.map((link) => (
                    <li key={link.name}>
                      <Link 
                        to={link.path}
                        className="text-sm font-bold text-gray-500 hover:text-white transition-all duration-300 flex items-center gap-3 group"
                      >
                        <div className="w-1.5 h-1.5 bg-brand-orange rounded-full scale-0 group-hover:scale-100 transition-transform shadow-[0_0_10px_rgba(252,128,25,0.5)]" />
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="h-px bg-gradient-to-r from-transparent via-white/5 to-transparent mb-16" />

        <div className="flex flex-col lg:flex-row justify-between items-center gap-10">
          <div className="flex flex-col md:flex-row items-center gap-10 text-[10px] font-black uppercase tracking-[0.3em] text-gray-600">
            <p>© {currentYear} BLINKBITE. ALL RIGHTS RESERVED.</p>
            <div className="hidden md:block w-2 h-2 bg-white/5 rounded-full" />
            <p>CRAFTED WITH PASSION FOR FOODIES</p>
          </div>
          
          <div className="flex flex-wrap justify-center items-center gap-10 text-[11px] font-black uppercase tracking-[0.2em] text-gray-500">
            <span className="flex items-center gap-3 hover:text-white transition-colors cursor-pointer group">
              <div className="w-8 h-8 rounded-xl bg-white/5 flex items-center justify-center group-hover:bg-brand-orange transition-colors">
                <MapPin size={16} />
              </div> 
             Odisha, India
            </span>
            <span className="flex items-center gap-3 hover:text-white transition-colors cursor-pointer group">
              <div className="w-8 h-8 rounded-xl bg-white/5 flex items-center justify-center group-hover:bg-brand-orange transition-colors">
                <Mail size={16} />
              </div>
              support@blinkbite.com
            </span>
            <span className="flex items-center gap-3 hover:text-white transition-colors cursor-pointer group">
              <div className="w-8 h-8 rounded-xl bg-white/5 flex items-center justify-center group-hover:bg-brand-orange transition-colors">
                <Phone size={16} />
              </div>
              1800-BLINK-BITE
            </span>
          </div>
        </div>
      </div>
      
      {/* Decorative Blur */}
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-brand-orange/5 rounded-full blur-[120px]" />
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-brand-green/5 rounded-full blur-[120px]" />
    </footer>
  );
}
