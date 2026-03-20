import React from 'react';
import { motion } from 'framer-motion';
import { Target, Eye, PenTool, ShieldCheck, Microscope, HeartHandshake } from 'lucide-react';
import { SectionWrapper } from '../components/SectionWrapper';

const PhilosophyCard = ({ icon: Icon, title, text }) => (
    <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="p-10 bg-white rounded-3xl border border-slate-100 hover:shadow-xl transition-all duration-500 group"
    >
        <div className="w-16 h-16 bg-slate-50 text-primary-blue rounded-2xl flex items-center justify-center mb-8 group-hover:bg-accent-red group-hover:text-white transition-all duration-500 shadow-inner">
            <Icon className="w-8 h-8" />
        </div>
        <h3 className="text-2xl font-black font-heading text-primary-blue mb-4 tracking-tight">{title}</h3>
        <p className="text-slate-600 leading-relaxed font-medium">{text}</p>
    </motion.div>
);

export const About = () => {
    return (
        <div className="pt-32 pb-24 px-6 bg-white overflow-hidden">
            <div className="max-w-7xl mx-auto">
                {/* Intro */}
                <div className="grid lg:grid-cols-2 gap-20 items-center mb-32">
                    <SectionWrapper>
                        <span className="inline-flex items-center gap-2 px-4 py-2 bg-accent-red/10 text-accent-red text-[10px] font-black tracking-[0.3em] uppercase rounded-lg mb-8 border border-accent-red/20 shadow-sm">
                            <div className="w-1.5 h-1.5 bg-accent-red rounded-full animate-pulse" />
                            Our Legacy
                        </span>
                        <h1 className="text-5xl md:text-7xl font-black font-heading text-primary-blue mb-10 leading-[0.95] tracking-tighter">
                            Crafting Precision <br />
                            <span className="text-transparent bg-clip-text bg-linear-to-r from-accent-red to-red-500">In Every Stitch.</span>
                        </h1>
                        <p className="text-gray-600 text-lg leading-relaxed mb-8">
                            Founded on the pillars of precision and integrity, Fusion Sports Wear Pvt Ltd has evolved from a small boutique workshop into one of India’s premier institutional manufacturing facilities.
                        </p>
                        <div className="grid grid-cols-2 gap-10 py-10 border-t border-slate-100">
                            <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}>
                                <h4 className="text-4xl font-black text-primary-blue mb-2 tracking-tighter">15+</h4>
                                <p className="text-[10px] text-slate-400 uppercase font-black tracking-widest">Years of Expertise</p>
                            </motion.div>
                            <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.1 }}>
                                <h4 className="text-4xl font-black text-accent-red mb-2 tracking-tighter">100%</h4>
                                <p className="text-[10px] text-slate-400 uppercase font-black tracking-widest">In-house Production</p>
                            </motion.div>
                        </div>
                    </SectionWrapper>
                    <div className="relative">
                        <div className="absolute inset-0 bg-primary-blue rounded-[3rem] rotate-3 -z-10" />
                        <img
                            src="https://images.unsplash.com/photo-1558444479-c84825d2ea40?auto=format&fit=crop&q=80&w=1000"
                            alt="Manufacturing"
                            className="rounded-[3rem] shadow-2xl w-full aspect-square object-cover"
                        />
                    </div>
                </div>

                {/* Vision & Mission */}
                <div className="grid md:grid-cols-2 gap-12 mb-32">
                    <motion.div 
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="bg-primary-blue p-16 rounded-[4rem] text-white overflow-hidden relative shadow-2xl"
                    >
                        <Target className="absolute -top-10 -right-10 w-48 h-48 text-white/5 rotate-12" />
                        <h2 className="text-3xl font-black font-heading mb-8 flex items-center gap-4 tracking-tight text-white">
                            <Target className="text-accent-red" /> Vision
                        </h2>
                        <p className="text-slate-300 text-xl leading-relaxed font-medium">
                            To be the global benchmark for institutional garmenting—where cutting-edge technology meets human craftsmanship to define brand identities.
                        </p>
                    </motion.div>
                    <motion.div 
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="bg-accent-red p-16 rounded-[4rem] text-white overflow-hidden relative shadow-2xl"
                    >
                        <Eye className="absolute -top-10 -right-10 w-48 h-48 text-white/5 -rotate-12" />
                        <h2 className="text-3xl font-black font-heading mb-8 flex items-center gap-4 tracking-tight text-white">
                            <Eye className="text-white" /> Mission
                        </h2>
                        <p className="text-red-50/90 text-xl leading-relaxed font-medium">
                            Empowering institutions with durable, comfortable, and aesthetically superior apparel through transparent and highly efficient manufacturing processes.
                        </p>
                    </motion.div>
                </div>

                {/* Philosophy */}
                <SectionWrapper className="mb-32">
                    <div className="text-center max-w-2xl mx-auto mb-20">
                        <h2 className="text-3xl md:text-5xl font-black font-heading text-primary-blue mb-6 tracking-tighter">Our Philosophy</h2>
                        <p className="text-gray-500">How we maintain the highest standards in the industry.</p>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        <PhilosophyCard
                            icon={PenTool}
                            title="Design Intent"
                            text="Every garment starts with an objective—whether it's moisture management for athletes or durability for school uniforms."
                        />
                        <PhilosophyCard
                            icon={Microscope}
                            title="Material Science"
                            text="We source Yarns directly from mills, ensuring 100% virgin fabric quality and color consistency across every single batch."
                        />
                        <PhilosophyCard
                            icon={ShieldCheck}
                            title="Zero-Defect Goal"
                            text="Our 4-stage quality check ensures that zero defective pieces leave our facility, maintaining your trust and our reputation."
                        />
                        <PhilosophyCard
                            icon={HeartHandshake}
                            title="Ethical Workforce"
                            text="We take pride in our 200+ skilled artisans who work in a safe, fair-wage environment with full social security benefits."
                        />
                        <PhilosophyCard
                            icon={ShieldCheck}
                            title="Infrastructure"
                            text="Sprawling 50,000 sq.ft facility equipped with Juki machines, automated spreading, and digital marking systems."
                        />
                        <PhilosophyCard
                            icon={PenTool}
                            title="Eco-Commitment"
                            text="Our printing units use GOTS certified water-based inks, significantly reducing our chemical and environmental footprint."
                        />
                    </div>
                </SectionWrapper>
            </div>
        </div>
    );
};
