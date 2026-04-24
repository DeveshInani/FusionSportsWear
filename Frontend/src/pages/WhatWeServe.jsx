import React from 'react';
import { motion } from 'framer-motion';
import { 
    ChevronDown, 
    School, 
    Building2, 
    Trophy,
    CheckCircle2,
    Factory,
    Layers,
    Target,
    Activity,
    ArrowUpRight,
    Search,
    Zap,
    Package
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '@/utils/cn';

const productSections = [
    {
        id: "hero",
        title: "Crafted Uniforms.",
        subtitle: "Designed for Identity.",
        desc: "Premium fabrics, custom designs, and durable stitching tailored for schools, corporates, and sports teams.",
        type: "intro",
        image: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=1600&q=80"
    },
    {
        id: "sports",
        title: "Sports",
        tagline: "Performance. Speed. Unity.",
        desc: "High-intensity athletic gear designed for maximum mobility and team performance.",
        icon: Trophy,
        color: "text-primary-blue",
        image: "https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=1600&q=80"
    },
    {
        id: "tshirt",
        title: "T-Shirts",
        tagline: "Comfort. Style. Quality.",
        desc: "Premium t-shirts designed for comfort and durability in various applications.",
        icon: CheckCircle2,
        color: "text-blue-500",
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1600&q=80"
    },
    {
        id: "shorts",
        title: "Shorts",
        tagline: "Lightweight. Breathable. Active.",
        desc: "Comfortable shorts perfect for sports and casual wear.",
        icon: Activity,
        color: "text-emerald-500",
        image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1600&q=80"
    },
    {
        id: "pants",
        title: "Pants",
        tagline: "Professional. Durable. Versatile.",
        desc: "High-quality pants for various institutional and professional needs.",
        icon: Building2,
        color: "text-slate-900",
        image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=1600&q=80"
    },
    {
        id: "school-uniforms",
        title: "School Uniforms",
        tagline: "Clean. Comfortable. Durable.",
        desc: "School uniforms that survive the playground while maintaining a sharp, institutional look.",
        icon: School,
        color: "text-blue-500",
        image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1600&q=80"
    },
    {
        id: "corporate-uniforms",
        title: "Corporate Uniforms",
        tagline: "Professional. Sharp. Identity.",
        desc: "Elevating your brand identity through bespoke executive wear.",
        icon: Building2,
        color: "text-slate-900",
        image: "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=1600&q=80"
    },
    {
        id: "industrial-uniforms",
        title: "Industrial Uniforms",
        tagline: "Rugged. Safe. Functional.",
        desc: "Heavy-duty utility wear designed for industrial and utility applications.",
        icon: Factory,
        color: "text-accent-red",
        image: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=1600&q=80"
    },
    {
        id: "socks",
        title: "Socks",
        tagline: "Cushioned. Anti-Microbial. Soft.",
        desc: "Engineered for long-lasting comfort and performance.",
        icon: Target,
        color: "text-emerald-500",
        image: "https://images.unsplash.com/photo-1586350977771-b3b0abd50c82?auto=format&fit=crop&w=1600&q=80"
    },
    {
        id: "tie",
        title: "Ties",
        tagline: "Sharp. Elegant. Woven.",
        desc: "The finishing touch to your institutional brand.",
        icon: Layers,
        color: "text-indigo-600",
        image: "https://images.unsplash.com/photo-1593032465171-8bd2f1bce0d4?auto=format&fit=crop&w=1600&q=80"
    },
    {
        id: "shoes",
        title: "Shoes",
        tagline: "Lightweight. Steady. Ergonomic.",
        desc: "Footwear designed for institutional health and comfort.",
        icon: Zap,
        color: "text-amber-500",
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1600&q=80"
    }
];

const SpecBlock = ({ label, value }) => (
    <div className="flex flex-col gap-1 border-l-2 border-white/20 pl-4">
        <span className="text-[10px] font-black uppercase tracking-widest text-white/50">{label}</span>
        <span className="text-sm font-black text-white">{value}</span>
    </div>
);

export const WhatWeServe = () => {
    const handleWhatsAppChat = (section) => {
        const message = `Hi Fusion SportsWear! I'm interested in your ${section.title}.

Category: ${section.title}
Type: ${section.tagline}
Requirements: Please share more details, pricing, and customization options.

Please help me with this enquiry.`;

        const whatsappUrl = `https://wa.me/919849032961?text=${encodeURIComponent(message)}`;
        window.open(whatsappUrl, '_blank');
    };

    return (
        <div className="h-[calc(100vh-5rem)] overflow-y-scroll snap-y snap-mandatory scroll-smooth bg-slate-950">
            {productSections.map((section, idx) => (
                <section 
                    key={section.id}
                    className="relative h-[calc(100vh-5rem)] w-full snap-start flex items-center justify-center overflow-hidden bg-slate-900"
                >
                    <div className="absolute inset-0">
                        <img
                            src={section.image}
                            alt={section.title}
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/82 to-slate-950/45" />
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(14,165,233,0.22),transparent_32%),radial-gradient(circle_at_bottom_left,rgba(15,23,42,0.72),transparent_38%)]" />
                    </div>

                    {/* Content Overlay */}
                    <div className="relative z-10 max-w-7xl mx-auto px-6 w-full h-full flex flex-col justify-center">
                        <motion.div
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, ease: "easeOut" }}
                            viewport={{ once: false, amount: 0.5 }}
                            className="max-w-3xl"
                        >
                            {section.type === 'intro' ? (
                                <>
                                    <h1 className="text-7xl md:text-9xl font-black text-white mb-8 tracking-tighter uppercase leading-[0.85]">
                                        {section.title}<br />
                                        <span className="text-primary-blue">{section.subtitle}</span>
                                    </h1>
                                    <p className="text-xl text-white/70 max-w-xl font-medium leading-relaxed mb-12">
                                        {section.desc}
                                    </p>
                                    <div className="flex gap-6">
                                        <Link to="/catalogue" className="px-10 py-5 bg-primary-blue text-white font-black uppercase text-[11px] tracking-widest rounded-2xl shadow-2xl shadow-primary-blue/20">
                                            Explore Catalogue
                                        </Link>
                                        <button className="flex items-center gap-2 text-white font-black uppercase text-[11px] tracking-widest animate-bounce mt-4">
                                            Scroll Down <ChevronDown className="w-5 h-5" />
                                        </button>
                                    </div>
                                </>
                            ) : (
                                <>
                                    <div className="flex items-center gap-4 mb-6">
                                        <section.icon className={cn("w-10 h-10", section.color)} />
                                        <span className="text-[12px] font-black uppercase tracking-[0.4em] text-white opacity-50">{section.tagline}</span>
                                    </div>
                                    <h2 className="text-6xl md:text-8xl font-black text-white mb-8 tracking-tighter uppercase leading-none">
                                        {section.title}
                                    </h2>
                                    <p className="text-lg text-white/60 max-w-2xl font-medium leading-relaxed mb-12">
                                        {section.desc}
                                    </p>

                                    <div className="space-y-5">
                                        <p className="text-[11px] font-black uppercase tracking-[0.32em] text-white/55">
                                             Contact Us Through Enquiry or WhatsApp for More Details
                                        </p>
                                        <div className="flex flex-wrap items-center gap-4">
                                            <Link
                                                to="/contact"
                                                className="inline-flex min-h-16 min-w-[240px] items-center justify-between gap-4 px-6 py-4 bg-white text-slate-950 rounded-2xl font-black uppercase text-[11px] tracking-widest shadow-2xl shadow-black/20 hover:bg-primary-blue hover:text-white transition-all group"
                                            >
                                                <span>Send Enquiry</span>
                                                <div className="w-10 h-10 bg-slate-950/5 text-slate-950 rounded-full flex items-center justify-center group-hover:bg-white/15 group-hover:text-white transition-all">
                                                    <ArrowUpRight className="w-5 h-5" />
                                                </div>
                                            </Link>
                                            <button
                                                type="button"
                                                onClick={() => handleWhatsAppChat(section)}
                                                className="inline-flex min-h-16 min-w-[240px] items-center justify-center gap-3 px-6 py-4 bg-green-500 text-white font-black uppercase text-[11px] tracking-widest rounded-2xl shadow-2xl shadow-green-500/20 hover:bg-green-600 transition-all"
                                            >
                                                <span>WhatsApp Contact</span>
                                            </button>
                                        </div>
                                    </div>
                                </>
                            )}
                        </motion.div>
                    </div>

                    {/* Section Indicator */}
                    <div className="absolute right-10 top-1/2 -translate-y-1/2 flex flex-col gap-4 z-20">
                        {productSections.map((_, i) => (
                            <div 
                                key={i} 
                                className={cn(
                                    "w-1.5 h-1.5 rounded-full transition-all duration-500",
                                    i === idx ? "h-10 bg-primary-blue" : "bg-white/20"
                                )} 
                            />
                        ))}
                    </div>
                </section>
            ))}
        </div>
    );
};
