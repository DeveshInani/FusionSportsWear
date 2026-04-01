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
    Building2,
    Globe,
    Cpu
} from 'lucide-react';
import { SectionWrapper } from '@/components/common/SectionWrapper';

const InfoCard = ({ icon: Icon, title, text, items, delay = 0 }) => (
    <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay }}
        viewport={{ once: true }}
        className="p-12 bg-white rounded-[3rem] border border-slate-100 hover:shadow-[0_20px_60px_rgba(14,165,233,0.1)] hover:border-primary-blue/20 transition-all duration-700 group relative overflow-hidden"
    >
        <div className="absolute top-0 right-0 w-32 h-32 bg-primary-blue/5 rounded-full -mr-16 -mt-16 group-hover:scale-110 transition-transform duration-700" />
        <div className="w-16 h-16 bg-slate-50 text-primary-blue rounded-2xl flex items-center justify-center mb-10 group-hover:bg-primary-blue group-hover:text-white transition-all duration-500 shadow-inner">
            <Icon className="w-8 h-8" />
        </div>
        <h3 className="text-xl font-black font-heading text-slate-900 mb-6 tracking-tighter uppercase">{title}</h3>
        {text && <p className="text-slate-500 leading-relaxed font-medium mb-8">{text}</p>}
        {items && (
            <ul className="space-y-4">
                {items.map((item, idx) => (
                    <li key={idx} className="flex items-center gap-4 text-slate-400 text-[10px] font-black uppercase tracking-widest">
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
        <div className="pt-32 pb-24 px-6 bg-white selection:bg-primary-blue/10">
            <div className="max-w-7xl mx-auto">
                {/* Introduction */}
                <div className="grid lg:grid-cols-2 gap-24 items-center mb-40">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <div className="flex items-center gap-3 mb-8">
                            <span className="w-12 h-1 bg-primary-blue rounded-full" />
                            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-primary-blue">Our Identity</span>
                        </div>
                        <h1 className="text-6xl md:text-8xl font-black text-slate-900 mb-12 leading-[0.85] tracking-tighter uppercase">
                            Integrated <br />
                            <span className="text-primary-blue">Manufacturing</span> Facility.
                        </h1>
                        <p className="text-xl text-slate-500 leading-relaxed mb-12 border-l-4 border-accent-red pl-8 font-medium">
                            Fusion Sports Wear Pvt Ltd is a trusted manufacturing partner for leading institutions and sports organizations. We provide high-quality apparel solutions through 100% in-house production.
                        </p>
                    </motion.div>
                    <div className="relative group">
                        <div className="absolute -inset-4 bg-primary-blue/10 rounded-[4rem] group-hover:-inset-2 transition-all duration-700" />
                        <img
                            src="https://images.unsplash.com/photo-1558444479-c84825d2ea40?auto=format&fit=crop&q=80&w=1200"
                            alt="Manufacturing Facility"
                            className="rounded-[3.5rem] shadow-2xl w-full aspect-square object-cover relative z-10"
                        />
                        <div className="absolute -bottom-10 -right-10 bg-white p-12 rounded-[3rem] shadow-2xl border border-slate-50 z-20 hidden md:block">
                            <Quote className="text-accent-red w-12 h-12 mb-6 opacity-20" />
                            <p className="text-slate-900 font-black font-heading text-2xl tracking-tighter leading-none">Complete <br />End-to-End <br />Production Hub.</p>
                        </div>
                    </div>
                </div>

                {/* Our Capacities */}
                <SectionWrapper className="mb-40">
                    <div className="text-center max-w-3xl mx-auto mb-24">
                        <h2 className="text-4xl md:text-6xl font-black text-slate-900 mb-10 tracking-tighter uppercase leading-none">
                            Production <span className="text-primary-blue">Capacity</span>
                        </h2>
                        <p className="text-slate-500 font-black uppercase text-[10px] tracking-[0.4em]">Our Facilities</p>
                    </div>
                    <div className="grid md:grid-cols-3 gap-12">
                        <InfoCard
                            icon={Scissors}
                            title="Precision Stitching"
                            text="High-capacity stitching units utilizing modern industrial sewing technology for consistent quality production."
                            delay={0.1}
                        />
                        <InfoCard
                            icon={Cpu}
                            title="Embroidery Unit"
                            text="Automated embroidery systems for high-resolution logo and brand embroidery."
                            delay={0.2}
                        />
                        <InfoCard
                            icon={Printer}
                            title="Sublimation Printing"
                            text="Advanced printing technology ensuring vibrant, long-lasting colors and detailed designs."
                            delay={0.3}
                        />
                    </div>
                </SectionWrapper>

                {/* Vision & Mission */}
                <div className="grid md:grid-cols-2 gap-12 mb-40">
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        className="bg-slate-900 p-20 rounded-[5rem] text-white overflow-hidden relative shadow-2xl group border border-white/5"
                    >
                        <div className="absolute -top-10 -right-10 w-64 h-64 bg-primary-blue/10 blur-[100px] rounded-full group-hover:bg-primary-blue/20 transition-all duration-1000" />
                        <div className="relative z-10 h-full flex flex-col items-start">
                            <Target className="text-primary-blue w-12 h-12 mb-10" /> 
                            <h2 className="text-4xl font-black mb-10 tracking-tighter uppercase text-white leading-none">
                                Our Vision
                            </h2>
                            <p className="text-slate-400 text-xl leading-relaxed border-l-4 border-primary-blue pl-8">
                                To be the leading B2B manufacturer for school and corporate uniforms through precision and modern technology.
                            </p>
                        </div>
                    </motion.div>
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.2 }}
                        className="bg-primary-blue p-20 rounded-[5rem] text-white overflow-hidden relative shadow-2xl group border border-white/5"
                    >
                        <div className="absolute -top-10 -right-10 w-64 h-64 bg-white/10 blur-[100px] rounded-full group-hover:bg-white/20 transition-all duration-1000" />
                        <div className="relative z-10 h-full flex flex-col items-start">
                            <Zap className="text-white w-12 h-12 mb-10 animate-pulse" /> 
                            <h2 className="text-4xl font-black mb-10 tracking-tighter uppercase text-white leading-none">
                                Our Mission
                            </h2>
                            <p className="text-white/80 text-xl leading-relaxed border-l-4 border-white/30 pl-8">
                                Creating high-quality apparel that ensures comfort, durability, and a professional brand image for our clients.
                            </p>
                        </div>
                    </motion.div>
                </div>

                {/* Our Partners */}
                <SectionWrapper className="mb-40 bg-slate-50 py-32 px-12 md:px-24 rounded-[6rem] relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_10%_20%,rgba(14,165,233,0.05),transparent)]" />
                    <div className="grid lg:grid-cols-2 gap-24 items-center relative z-10">
                        <div>
                            <h2 className="text-4xl md:text-6xl font-black text-slate-900 mb-10 tracking-tighter uppercase leading-none">
                                Our <span className="text-primary-blue">Partners</span>
                            </h2>
                            <p className="text-slate-500 text-lg leading-relaxed font-medium mb-12">
                                We maintain strong partnerships with leading fabric suppliers and institutional brands.
                            </p>
                            <div className="flex flex-wrap gap-6">
                                {["S Kumar’s", "Mafatlal", "Wocky Tocky"].map((brand, i) => (
                                    <span key={i} className="px-10 py-5 bg-white rounded-2xl border border-slate-100 text-slate-900 font-black uppercase tracking-[0.2em] text-[10px] shadow-sm hover:scale-105 transition-transform">
                                        {brand}
                                    </span>
                                ))}
                            </div>
                        </div>
                        <div className="bg-white p-16 rounded-[4rem] shadow-2xl border border-slate-100 flex items-center justify-center relative group">
                            <div className="absolute inset-0 bg-primary-blue/5 scale-0 group-hover:scale-100 transition-transform duration-700 rounded-[3rem]" />
                            <div className="text-center relative z-10">
                                <Handshake className="text-primary-blue w-24 h-24 mx-auto mb-8" />
                                <h4 className="text-3xl font-black text-slate-900 uppercase tracking-tighter">Trusted Partner</h4>
                                <p className="text-slate-400 mt-4 font-black uppercase tracking-[0.3em] text-[9px]">Excellence through collaboration</p>
                            </div>
                        </div>
                    </div>
                </SectionWrapper>

                {/* Our Services */}
                <SectionWrapper className="mb-20">
                    <div className="text-center max-w-3xl mx-auto mb-24">
                        <h2 className="text-4xl md:text-6xl font-black text-slate-900 mb-8 tracking-tighter uppercase leading-none">Our <span className="text-primary-blue">Services</span></h2>
                        <p className="text-slate-500 font-black uppercase text-[10px] tracking-[0.4em]">Complete Manufacturing Solutions</p>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
                        <InfoCard
                            icon={Building2}
                            title="Institutional Uniforms"
                            items={["Corporate Wear", "School Uniforms"]}
                            delay={0.1}
                        />
                        <InfoCard
                            icon={Zap}
                            title="Performance Gear"
                            items={["Sweat-Resistant Fabric", "Sublimation Kits"]}
                            delay={0.2}
                        />
                        <InfoCard
                            icon={Printer}
                            title="Printing Services"
                            items={["Process Transfer", "HD Printing"]}
                            delay={0.3}
                        />
                        <InfoCard
                            icon={Scissors}
                            title="Production Hub"
                            items={["Custom Tailoring", "Laser Cutting"]}
                            delay={0.4}
                        />
                        <InfoCard
                            icon={ShieldCheck}
                            title="Quality Control"
                            items={["Strict Quality Check", "Safe Delivery"]}
                            delay={0.5}
                        />
                        <InfoCard
                            icon={Globe}
                            title="Our Network"
                            items={["Concept Lab", "B2B Export Ready"]}
                            delay={0.6}
                        />
                    </div>
                </SectionWrapper>
            </div>
        </div>
    );
};
