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
        img: "https://images.unsplash.com/photo-1558222218-b7b54eede3f3?auto=format&fit=crop&q=80&w=2000",
        type: "intro"
    },
    {
        id: "school",
        title: "School Uniforms",
        tagline: "Clean. Comfortable. Durable.",
        desc: "We engineer school uniforms that survive the playground while maintaining a sharp, institutional look. Our fabrics are selected for daily resilience and student comfort.",
        img: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&q=80&w=2000",
        specs: [
            { label: "Material", value: "Cotton-Poly Blend (65/35)" },
            { label: "Fabric", value: "Fine Twill / Pique" },
            { label: "GSM", value: "180 - 220 Range" },
            { label: "Usage", value: "Daily Institutional Wear" }
        ],
        features: ["Anti-Pilling Finish", "Reinforced Stitching", "Breathable Mesh"],
        icon: School,
        color: "text-blue-500"
    },
    {
        id: "corporate",
        title: "Corporate Wear",
        tagline: "Professional. Sharp. Identity.",
        desc: "Elevating your brand identity through bespoke executive wear. From formal shirts to custom blazers, we ensure your team looks as professional as their performance.",
        img: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&q=80&w=2000",
        specs: [
            { label: "Material", value: "Premium Giza Cotton / PV" },
            { label: "Fabric", value: "Oxford / Fil-a-Fil" },
            { label: "GSM", value: "140 - 180 Range" },
            { label: "Usage", value: "Executive Environments" }
        ],
        features: ["Easy-Iron Finish", "Custom Embroidery", "Breathable Weave"],
        icon: Building2,
        color: "text-slate-900"
    },
    {
        id: "sports",
        title: "Sports & Athletics",
        tagline: "Performance. Speed. Unity.",
        desc: "High-intensity athletic gear designed for maximum mobility. Our moisture-wicking technology keeps athletes cool under pressure while ensuring vibrant, long-lasting team colors.",
        img: "https://images.unsplash.com/photo-1556906781-9a412961c28c?auto=format&fit=crop&q=80&w=1200",
        specs: [
            { label: "Material", value: "100% Micro-Polyester" },
            { label: "Fabric", value: "Honeycomb / Birdseye" },
            { label: "GSM", value: "140 - 160 Range" },
            { label: "Usage", value: "Athletic Performance" }
        ],
        features: ["Moisture Wicking", "4-Way Stretch", "Rapid Dry Tech"],
        icon: Trophy,
        color: "text-primary-blue"
    },
    {
        id: "bulk",
        title: "Institutional Bulk",
        tagline: "Scalable. Consistent. Quality.",
        desc: "Rugged utility wear and event gear designed for high-volume deployments. We maintain strict quality control across thousands of units for events, factories, and logicstics.",
        img: "https://plus.unsplash.com/premium_photo-1661919420067-1510d216bc35?auto=format&fit=crop&q=80&w=1200",
        specs: [
            { label: "Material", value: "Heavy Duty Drill / Canvas" },
            { label: "Fabric", value: "Rugged Twill" },
            { label: "GSM", value: "240 - 300 Range" },
            { label: "Usage", value: "Industrial & Utility" }
        ],
        features: ["Tear Resistant", "Industrial Grade", "Bulk Precision"],
        icon: Factory,
        color: "text-accent-red"
    },
    {
        id: "sports-apparel",
        title: "High Performance. Technical Gear.",
        subtitle: "Sports Apparel",
        desc: "Advanced compression and ventilation gear. Designed to optimize heat dissipation and muscle support for elite athletes.",
        img: "https://images.unsplash.com/photo-1517870662584-88aa3801f4c7?auto=format&fit=crop&q=80&w=1200",
        specs: [
            { label: "Material", value: "Polyamide / Elastane" },
            { label: "Fabric", value: "Technical Compression" },
            { label: "GSM", value: "220 - 280 Range" },
            { label: "Usage", value: "Professional Sports" }
        ],
        features: ["Graduated Compression", "Laser-Cut Vents", "Anti-Friction Seams"],
        icon: Activity,
        color: "text-primary-blue"
    },
    {
        id: "socks",
        title: "Premium Socks",
        tagline: "Cushioned. Anti-Microbial. Soft.",
        desc: "Engineered for long-lasting comfort. Our socks feature Terry-cushioned soles and arch support to reduce fatigue during institutional or athletic activities.",
        img: "https://images.unsplash.com/photo-1582966772640-310b9a47ef0e?auto=format&fit=crop&q=80&w=1200",
        specs: [
            { label: "Material", value: "80% Cotton / 20% Spandex" },
            { label: "Fabric", value: "Terry Cushion Knit" },
            { label: "GSM", value: "High Density Weight" },
            { label: "Usage", value: "Athletic & Formal" }
        ],
        features: ["Odor Control", "Arch Compression", "Breathable Top Mesh"],
        icon: Target,
        color: "text-emerald-500"
    },
    {
        id: "ties",
        title: "Identity Ties",
        tagline: "Sharp. Elegant. Woven.",
        desc: "The finishing touch to your institutional brand. Hand-finished Jacquard ties with bespoke logo weaving and vibrant colors that never fade.",
        img: "https://images.unsplash.com/photo-1598136490941-30d885318abd?auto=format&fit=crop&q=80&w=1200",
        specs: [
            { label: "Material", value: "Fine Micro-Fiber / Silk" },
            { label: "Fabric", value: "Bespoke Jacquard" },
            { label: "GSM", value: "N/A (Fine Thread Count)" },
            { label: "Usage", value: "School & Corporate" }
        ],
        features: ["Hand-Finished Seams", "Vibrant Logo Weave", "Stain Resistant"],
        icon: Layers,
        color: "text-indigo-600"
    },
    {
        id: "shoes",
        title: "Institutional Shoes",
        tagline: "Lightweight. Steady. Ergonomic.",
        desc: "Footwear designed for institutional health. Featuring non-marking soles and ergonomic insoles to support development and long-shift comfort.",
        img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=1200",
        specs: [
            { label: "Material", value: "Breathable Mesh / Synthetic" },
            { label: "Fabric", value: "Vulcanized Rubber" },
            { label: "GSM", value: "Extra-Light Weight" },
            { label: "Usage", value: "Physical Education" }
        ],
        features: ["Anti-Skid Sole", "Breathability Focus", "Impact Absorption"],
        icon: Zap,
        color: "text-amber-500"
    },
    {
        id: "kit",
        title: "School Gear & Kits",
        tagline: "Rugged. Spacious. Organized.",
        desc: "Heavy-duty student equipment. Our bags and kits are built with military-grade thread to survive the most rigorous daily schedules.",
        img: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&q=80&w=1200",
        specs: [
            { label: "Material", value: "Waterproof 600D Nylon" },
            { label: "Fabric", value: "Rugged Cordura Weave" },
            { label: "GSM", value: "Industrial Grade" },
            { label: "Usage", value: "Student Organization" }
        ],
        features: ["YKK Puncture Proof Zips", "Waterproof Lining", "Glow-in-Dark Stripes"],
        icon: Package,
        color: "text-orange-600"
    }
];

const SpecBlock = ({ label, value }) => (
    <div className="flex flex-col gap-1 border-l-2 border-white/20 pl-4">
        <span className="text-[10px] font-black uppercase tracking-widest text-white/50">{label}</span>
        <span className="text-sm font-black text-white">{value}</span>
    </div>
);

export const WhatWeServe = () => {
    return (
        <div className="h-[calc(100vh-5rem)] overflow-y-scroll snap-y snap-mandatory scroll-smooth bg-slate-950">
            {productSections.map((section, idx) => (
                <section 
                    key={section.id}
                    className="relative h-[calc(100vh-5rem)] w-full snap-start flex items-center justify-center overflow-hidden"
                >
                    {/* Background Image */}
                    <div className="absolute inset-0 z-0">
                        <img 
                            src={section.img} 
                            alt={section.title} 
                            className="w-full h-full object-cover brightness-50"
                        />
                        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/40 via-transparent to-slate-950" />
                    </div>

                    {/* Content Overlay */}
                    <div className="relative z-10 max-w-7xl mx-auto px-6 w-full h-full flex flex-col justify-end pb-32 pt-24">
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

                                    {/* Tech Spec Bar */}
                                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 p-10 bg-white/5 backdrop-blur-xl rounded-[2.5rem] border border-white/10 mb-12 shadow-2xl relative overflow-hidden group">
                                        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary-blue to-transparent transform -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                                        {section.specs.map((spec, i) => (
                                            <SpecBlock key={i} {...spec} />
                                        ))}
                                    </div>

                                    {/* Features & Action */}
                                    <div className="flex flex-wrap items-center gap-12">
                                        <div className="flex gap-8">
                                            {section.features.map((feat, i) => (
                                                <div key={i} className="flex items-center gap-2">
                                                    <CheckCircle2 className="w-4 h-4 text-primary-blue" />
                                                    <span className="text-[10px] font-black uppercase tracking-widest text-white/70">{feat}</span>
                                                </div>
                                            ))}
                                        </div>
                                        <Link to="/contact" className="ml-auto flex items-center gap-4 group">
                                            <span className="text-[12px] font-black uppercase tracking-widest text-white">Get Custom Quote</span>
                                            <div className="w-12 h-12 bg-white text-slate-950 rounded-full flex items-center justify-center group-hover:bg-primary-blue group-hover:text-white transition-all">
                                                <ArrowUpRight className="w-6 h-6" />
                                            </div>
                                        </Link>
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
