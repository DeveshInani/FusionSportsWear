import React from 'react';
import { motion } from 'framer-motion';
import { 
    Zap, 
    ShieldCheck, 
    Droplets, 
    Wind, 
    Layers, 
    CheckCircle2, 
    ArrowUpRight,
    Activity,
    Cpu,
    Target
} from 'lucide-react';
import { SectionWrapper } from '@/components/common/SectionWrapper';
import { cn } from '@/utils/cn';

const fabricTypes = [
    {
        title: "Performance Micro-Polyester",
        category: "Athletic Gear",
        desc: "Engineered for high-intensity sports. Features advanced moisture management and 4-way stretch for maximum mobility.",
        features: ["Moisture Wicking", "Ultra Lightweight", "4-Way Stretch", "Quick Dry"],
        icon: Activity,
        color: "text-primary-blue",
        bg: "bg-primary-blue/5"
    },
    {
        title: "Elite Interlock Knit",
        category: "Jerseys & Training",
        desc: "A premium double-knit fabric that provides a smooth surface on both sides. Exceptional shape retention and durability.",
        features: ["Smooth Texture", "Anti-Pilling", "High Durability", "Shape Retention"],
        icon: Layers,
        color: "text-indigo-600",
        bg: "bg-indigo-50"
    },
    {
        title: "Cotton-Rich Pique",
        category: "Corporate & Polos",
        desc: "Combines the natural breathability of cotton with the durability of polyester. Perfect for a professional, crisp look.",
        features: ["Breathable Mesh", "Crisp Collar Fit", "Color Fast", "Soft Touch"],
        icon: Target,
        color: "text-emerald-600",
        bg: "bg-emerald-50"
    },
    {
        title: "Thermal Artic Fleece",
        category: "Winter & School Wear",
        desc: "Heavyweight brushed fleece designed for extreme comfort and heat retention during colder months.",
        features: ["Heat Retention", "Brushed Interior", "Anti-Static", "Non-Bulky"],
        icon: Zap,
        color: "text-amber-600",
        bg: "bg-amber-50"
    },
    {
        title: "Industrial Drill Cotton",
        category: "Workwear & Utility",
        desc: "Heavy-duty twill weave fabric designed for rugged environments. Resistant to tears and abrasions.",
        features: ["Heavy Duty", "Tear Resistant", "Industrial Grade", "Long Life"],
        icon: ShieldCheck,
        color: "text-slate-900",
        bg: "bg-slate-50"
    }
];

const FabricCard = ({ fabric, index }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: index * 0.1 }}
        viewport={{ once: true }}
        className="group p-10 rounded-[3rem] bg-white border border-slate-100 hover:shadow-[0_40px_80px_rgba(14,165,233,0.12)] hover:border-primary-blue/20 transition-all duration-500 relative overflow-hidden"
    >
        <div className="absolute top-0 right-0 w-32 h-32 bg-slate-50 rounded-full -mr-16 -mt-16 group-hover:scale-110 transition-transform duration-700" />
        
        <div className={cn("w-16 h-16 rounded-2xl flex items-center justify-center mb-8 shadow-inner transition-all duration-500 group-hover:scale-110", fabric.bg, fabric.color)}>
            <fabric.icon className="w-8 h-8" />
        </div>

        <p className={cn("text-[10px] font-black uppercase tracking-[0.3em] mb-3", fabric.color)}>{fabric.category}</p>
        <h3 className="text-2xl font-black text-slate-900 mb-6 tracking-tighter uppercase leading-none">{fabric.title}</h3>
        <p className="text-slate-500 text-sm font-medium leading-relaxed mb-8">{fabric.desc}</p>

        <div className="grid grid-cols-2 gap-3">
            {fabric.features.map((feature, idx) => (
                <div key={idx} className="flex items-center gap-2 group/feat">
                    <CheckCircle2 className="w-3.5 h-3.5 text-primary-blue opacity-40 group-hover/feat:opacity-100 transition-opacity" />
                    <span className="text-[9px] font-black uppercase tracking-widest text-slate-400 group-hover/feat:text-slate-900 transition-colors">{feature}</span>
                </div>
            ))}
        </div>
    </motion.div>
);

export const Fabrics = () => {
    return (
        <div className="bg-white min-h-screen selection:bg-primary-blue/10">
            {/* Hero Section */}
            <section className="relative pt-32 pb-24 px-6 overflow-hidden bg-slate-50">
                <div className="absolute top-0 right-0 w-[60%] h-full bg-primary-blue/5 blur-[120px] rounded-full -mr-[20%] -mt-20" />
                <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary-blue/5 blur-[100px] rounded-full -ml-48 translate-y-1/2" />
                
                <div className="max-w-7xl mx-auto relative z-10 text-center lg:text-left">
                    <div className="flex flex-col lg:flex-row gap-20 items-center">
                        <div className="flex-1">
                            <motion.div
                                initial={{ opacity: 0, x: -30 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.8 }}
                            >
                                <div className="flex items-center justify-center lg:justify-start gap-4 mb-8">
                                    <Cpu className="text-primary-blue w-6 h-6" />
                                    <span className="text-[10px] font-black uppercase tracking-[0.4em] text-primary-blue">Engineering Excellence</span>
                                </div>
                                <h1 className="text-6xl lg:text-9xl font-black text-slate-900 leading-[0.85] mb-10 tracking-tighter uppercase">
                                    Fabrics <br />
                                    We <span className="text-primary-blue font-outline text-transparent" style={{ webkitTextStroke: '2px #0EA5E9' }}>Serve</span>.
                                </h1>
                                <p className="text-xl text-slate-500 mb-12 max-w-xl font-medium leading-relaxed border-l-4 border-primary-blue pl-8 mx-auto lg:mx-0 text-left">
                                    We source and manufacturer premium grade textiles designed specifically for institutional durability and athletic performance. 
                                </p>
                                <div className="flex flex-wrap justify-center lg:justify-start gap-6">
                                    <div className="px-8 py-4 bg-white rounded-2xl border border-slate-200 shadow-sm flex items-center gap-3">
                                        <Wind className="w-5 h-5 text-primary-blue" />
                                        <span className="text-[10px] font-black uppercase tracking-widest text-slate-900">Breathable</span>
                                    </div>
                                    <div className="px-8 py-4 bg-white rounded-2xl border border-slate-200 shadow-sm flex items-center gap-3">
                                        <Droplets className="w-5 h-5 text-primary-blue" />
                                        <span className="text-[10px] font-black uppercase tracking-widest text-slate-900">Moisture Wicking</span>
                                    </div>
                                </div>
                            </motion.div>
                        </div>
                        <div className="flex-1 hidden lg:block">
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 1 }}
                                className="relative"
                            >
                                <div className="w-full aspect-square bg-slate-200 rounded-[5rem] overflow-hidden shadow-2xl relative group">
                                    <img src="https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&q=80&w=1200" alt="Fabric Texture" className="w-full h-full object-cover grayscale brightness-50 group-hover:grayscale-0 transition-all duration-1000" />
                                    <div className="absolute inset-0 bg-primary-blue/20 mix-blend-overlay" />
                                    <div className="absolute inset-0 flex items-center justify-center p-12 text-center">
                                        <div className="p-10 bg-white/10 backdrop-blur-md border border-white/20 rounded-[3rem]">
                                            <p className="text-4xl font-black text-white italic tracking-tighter uppercase mb-2">Technically <br />Superior</p>
                                            <p className="text-[9px] font-black text-white uppercase tracking-[0.3em] opacity-70">Fusion Standards</p>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Core Fabrics Grid */}
            <SectionWrapper className="py-40">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
                        {fabricTypes.map((fabric, idx) => (
                            <FabricCard key={idx} fabric={fabric} index={idx} />
                        ))}
                    </div>
                </div>
            </SectionWrapper>

            {/* Technical Breakdown */}
            <SectionWrapper className="py-40 bg-slate-950 text-white overflow-hidden relative">
                <div className="absolute top-0 right-0 w-96 h-96 bg-primary-blue/10 blur-[120px] rounded-full -mr-48 -mt-48" />
                
                <div className="max-w-7xl mx-auto px-6 relative z-10">
                    <div className="grid lg:grid-cols-2 gap-24 items-center">
                        <div>
                            <h2 className="text-5xl lg:text-7xl font-black mb-10 tracking-tighter uppercase leading-[0.9]">
                                Fabric <br />
                                <span className="text-primary-blue">Technology</span>
                            </h2>
                            <p className="text-slate-400 text-lg mb-16 leading-relaxed max-w-lg">
                                We utilize advanced textile engineering to ensure our garments survive 100+ wash cycles while maintaining professional elasticity.
                            </p>
                            
                            <div className="space-y-6">
                                {[
                                    { label: "Anti-Bacterial Treatment", sub: "Reduces odors and improves hygiene" },
                                    { label: "UV Protection Gear", sub: "Built-in UPF 50+ rating for outdoor play" },
                                    { label: "Color Retaining Tech", sub: "Ensures vibrant colors after repeated washes" }
                                ].map((item, i) => (
                                    <div key={i} className="flex items-center gap-6 p-6 bg-white/5 border border-white/10 rounded-3xl hover:bg-white/10 transition-all cursor-default">
                                        <div className="w-12 h-12 bg-primary-blue rounded-2xl flex items-center justify-center text-white font-black italic">
                                            {i + 1}
                                        </div>
                                        <div>
                                            <p className="text-sm font-black uppercase tracking-tight">{item.label}</p>
                                            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">{item.sub}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="relative">
                            <div className="absolute -inset-10 bg-primary-blue/5 blur-[100px] rounded-full" />
                            <div className="bg-white/5 border border-white/10 p-12 rounded-[4rem] backdrop-blur-sm relative z-10">
                                <div className="grid grid-cols-2 gap-10">
                                    <div className="text-center">
                                        <p className="text-5xl font-black text-primary-blue mb-2 tracking-tighter">100+</p>
                                        <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest">Wash Cycles</p>
                                    </div>
                                    <div className="text-center">
                                        <p className="text-5xl font-black text-accent-red mb-2 tracking-tighter">UV50+</p>
                                        <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest">Protection</p>
                                    </div>
                                    <div className="text-center">
                                        <p className="text-5xl font-black text-white mb-2 tracking-tighter">48H</p>
                                        <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest">Quick Dry</p>
                                    </div>
                                    <div className="text-center">
                                        <p className="text-5xl font-black text-indigo-400 mb-2 tracking-tighter">Eco</p>
                                        <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest">Friendly Sourcing</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </SectionWrapper>

            {/* CTA Section */}
            <SectionWrapper className="py-40 px-6">
                <div className="max-w-4xl mx-auto text-center">
                    <h2 className="text-4xl lg:text-6xl font-black text-slate-900 mb-8 uppercase tracking-tighter leading-tight">
                        Need a custom <br />
                        <span className="text-primary-blue">Fabric Solution?</span>
                    </h2>
                    <p className="text-slate-500 text-lg mb-12 font-medium">We can source specialized fabrics for unique institutional requirements or high-tech sports applications.</p>
                    <div className="flex flex-wrap justify-center gap-6">
                        <button className="px-12 py-6 bg-primary-blue text-white font-black uppercase text-[11px] tracking-widest rounded-2xl shadow-2xl shadow-primary-blue/20 hover:bg-slate-900 transition-all active:scale-95">
                            Consult Expert
                        </button>
                    </div>
                </div>
            </SectionWrapper>
        </div>
    );
};
