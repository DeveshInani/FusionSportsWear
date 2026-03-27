import React from 'react';
import { motion } from 'framer-motion';
import { 
    Target, 
    Eye, 
    ShieldCheck, 
    Scissors, 
    Printer, 
    Handshake, 
    Factory, 
    Zap, 
    Quote, 
    CheckCircle2, 
    Building2 
} from 'lucide-react';
import { SectionWrapper } from '@/components/common/SectionWrapper';

const InfoCard = ({ icon: Icon, title, text, items }) => (
    <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="p-10 bg-white rounded-3xl border border-slate-100 hover:shadow-xl transition-all duration-500 group relative overflow-hidden"
    >
        <div className="absolute top-0 left-0 w-1 h-0 bg-accent-red group-hover:h-full transition-all duration-500" />
        <div className="w-16 h-16 bg-slate-50 text-primary-blue rounded-2xl flex items-center justify-center mb-8 group-hover:bg-primary-blue group-hover:text-white transition-all duration-500 shadow-inner">
            <Icon className="w-8 h-8" />
        </div>
        <h3 className="text-2xl font-black font-heading text-primary-blue mb-4 tracking-tight uppercase">{title}</h3>
        {text && <p className="text-slate-600 leading-relaxed font-medium mb-4">{text}</p>}
        {items && (
            <ul className="space-y-3">
                {items.map((item, idx) => (
                    <li key={idx} className="flex items-center gap-3 text-slate-500 text-sm font-bold uppercase tracking-tight">
                        <CheckCircle2 className="w-4 h-4 text-accent-red shrink-0" />
                        {item}
                    </li>
                ))}
            </ul>
        )}
    </motion.div>
);

export const About = () => {
    return (
        <div className="pt-16 pb-24 px-6 bg-white overflow-hidden">
            <div className="max-w-7xl mx-auto">
                {/* Intro: Who We Are */}
                <div className="grid lg:grid-cols-2 gap-20 items-center mb-32">
                    <SectionWrapper>
                        <span className="inline-flex items-center gap-2 px-4 py-2 bg-accent-red/10 text-accent-red text-[10px] font-black tracking-[0.3em] uppercase rounded-lg mb-8 border border-accent-red/20 shadow-sm">
                            <div className="w-1.5 h-1.5 bg-accent-red rounded-full animate-pulse" />
                            Who We Are
                        </span>
                        <h1 className="text-5xl md:text-7xl font-black font-heading text-primary-blue mb-10 leading-[0.95] tracking-tighter">
                            Fusion <br />
                            <span className="text-transparent bg-clip-text bg-linear-to-r from-accent-red to-red-500">Sportswear & Uniforms.</span>
                        </h1>
                        <p className="text-gray-600 text-lg leading-relaxed mb-8 border-l-4 border-accent-red pl-6 font-medium">
                            Fusion Sportswear & Uniforms is a concept-based store offering complete ready-made and customized uniform solutions under one roof. We cater to schools, corporates, and sports organizations with high-quality apparel.
                        </p>
                    </SectionWrapper>
                    <div className="relative">
                        <div className="absolute inset-0 bg-primary-blue rounded-[3rem] rotate-3 -z-10" />
                        <img
                            src="https://images.unsplash.com/photo-1558444479-c84825d2ea40?auto=format&fit=crop&q=80&w=1000"
                            alt="Manufacturing"
                            className="rounded-[3rem] shadow-2xl w-full aspect-square object-cover"
                        />
                        <div className="absolute -bottom-6 -right-6 bg-white p-8 rounded-3xl shadow-2xl border border-slate-100 hidden md:block">
                            <Quote className="text-accent-red w-10 h-10 mb-4 opacity-20" />
                            <p className="text-primary-blue font-black font-heading text-xl italic leading-tight">Complete <br />Solutions under <br />one roof.</p>
                        </div>
                    </div>
                </div>

                {/* Our Strength */}
                <SectionWrapper className="mb-32">
                    <div className="text-center max-w-2xl mx-auto mb-20">
                        <h2 className="text-3xl md:text-5xl font-black font-heading text-primary-blue mb-6 tracking-tighter uppercase">Our Strength</h2>
                        <p className="text-gray-500 font-medium">We are a fully integrated unit equipped with advanced technology to maintain strict quality control and ensure timely delivery.</p>
                    </div>
                    <div className="grid md:grid-cols-3 gap-8">
                        <InfoCard
                            icon={Scissors}
                            title="Advanced Stitching"
                            text="High-precision industrial stitching machinery ensuring durable and resilient seams for every garment."
                        />
                        <InfoCard
                            icon={Factory}
                            title="Embroidery Facilities"
                            text="State-of-the-art embroidery units for high-detail logo placement and decorative brand elements."
                        />
                        <InfoCard
                            icon={Printer}
                            title="Printing Capabilities"
                            text="Advanced textile printing technology for vibrant, long-lasting colors and complex graphic designs."
                        />
                    </div>
                </SectionWrapper>

                {/* Vision & Mission */}
                <div className="grid md:grid-cols-2 gap-12 mb-32">
                    <motion.div 
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="bg-primary-blue p-16 rounded-[4rem] text-white overflow-hidden relative shadow-2xl"
                    >
                        <Target className="absolute -top-10 -right-10 w-48 h-48 text-white/5 rotate-12" />
                        <h2 className="text-3xl font-black font-heading mb-8 flex items-center gap-4 tracking-tight text-white uppercase">
                            <Target className="text-accent-red" /> Our Vision
                        </h2>
                        <p className="text-slate-300 text-xl leading-relaxed font-semibold">
                            To become a trusted and leading provider of uniforms and customized apparel across schools and organizations.
                        </p>
                    </motion.div>
                    <motion.div 
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="bg-accent-red p-16 rounded-[4rem] text-white overflow-hidden relative shadow-2xl"
                    >
                        <Zap className="absolute -top-10 -right-10 w-48 h-48 text-white/5 -rotate-12" />
                        <h2 className="text-3xl font-black font-heading mb-8 flex items-center gap-4 tracking-tight text-white uppercase">
                            <Zap className="text-white" /> Our Mission
                        </h2>
                        <p className="text-red-50/90 text-xl leading-relaxed font-semibold">
                            To deliver premium quality uniforms and sportswear that combine comfort, durability, and style.
                        </p>
                    </motion.div>
                </div>

                {/* Our Associations */}
                <SectionWrapper className="mb-32 bg-slate-50 py-24 px-12 rounded-[5rem]">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        <div>
                            <h2 className="text-4xl md:text-5xl font-black font-heading text-primary-blue mb-8 tracking-tighter uppercase">Our Associations</h2>
                            <p className="text-slate-600 text-lg leading-relaxed font-medium mb-10">
                                We take pride in our long-standing relationships with industry-leading brands and premium fabric manufacturers.
                            </p>
                            <div className="flex flex-wrap gap-4">
                                {["S Kumar’s", "Mafatal", "Wocky Tocky"].map((brand, i) => (
                                    <span key={i} className="px-8 py-4 bg-white rounded-2xl border border-slate-200 text-primary-blue font-black uppercase tracking-widest text-xs shadow-sm">
                                        {brand}
                                    </span>
                                ))}
                            </div>
                        </div>
                        <div className="bg-white p-12 rounded-[3rem] shadow-xl border border-slate-100 flex items-center justify-center">
                            <div className="text-center">
                                <Handshake className="text-accent-red w-20 h-20 mx-auto mb-6" />
                                <h4 className="text-2xl font-black text-primary-blue font-heading uppercase tracking-tight">Trusted Partners</h4>
                                <p className="text-slate-400 mt-2 font-bold uppercase tracking-widest text-[10px]">Excellence through collaboration</p>
                            </div>
                        </div>
                    </div>
                </SectionWrapper>

                {/* Our Services */}
                <SectionWrapper className="mb-10">
                    <div className="text-center max-w-2xl mx-auto mb-20">
                        <h2 className="text-3xl md:text-5xl font-black font-heading text-primary-blue mb-6 tracking-tighter uppercase">Our Services</h2>
                        <div className="w-24 h-2 bg-accent-red mx-auto rounded-full" />
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        <InfoCard
                            icon={Building2}
                            title="Institutional Uniforms"
                            items={["School uniforms", "Corporate uniforms"]}
                        />
                        <InfoCard
                            icon={Zap}
                            title="Athletic Apparel"
                            items={["Sportswear & kits"]}
                        />
                        <InfoCard
                            icon={Printer}
                            title="Specialized Printing"
                            items={["Sublimation printing", "Logo printing"]}
                        />
                        <InfoCard
                            icon={Scissors}
                            title="Custom Crafting"
                            items={["Customized stitching", "Embroidery"]}
                        />
                        <InfoCard
                            icon={ShieldCheck}
                            title="Quality Assurance"
                            items={["Strict quality control", "Timely delivery"]}
                        />
                        <InfoCard
                            icon={Target}
                            title="Full Integration"
                            items={["Concept-based store", "One-stop solution"]}
                        />
                    </div>
                </SectionWrapper>
            </div>
        </div>
    );
};
