import React from 'react';
import { motion } from 'framer-motion';
import { 
    Search, 
    Palette, 
    Layers, 
    Factory, 
    ShieldCheck, 
    Truck, 
    CheckCircle2,
    Scissors,
    Printer,
    PenTool,
    Zap
} from 'lucide-react';
import { SectionWrapper } from '@/components/common/SectionWrapper';

const StepCard = ({ number, title, desc, icon: Icon, subItems }) => (
    <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="group relative p-10 bg-white rounded-[3rem] border border-slate-100 hover:shadow-2xl transition-all duration-500 overflow-hidden"
    >
        <div className="absolute top-0 right-0 w-32 h-32 bg-slate-50 rounded-full -mr-16 -mt-16 group-hover:bg-accent-red/5 transition-colors duration-500" />
        <div className="relative z-10">
            <div className="flex items-center gap-6 mb-8">
                <div className="w-16 h-16 bg-primary-blue text-white rounded-2xl flex items-center justify-center text-2xl font-black font-heading shadow-xl shadow-primary-blue/20 group-hover:bg-accent-red transition-colors duration-500">
                    {number}
                </div>
                <div className="p-3 bg-slate-50 rounded-xl group-hover:bg-white transition-colors duration-500">
                    <Icon className="w-6 h-6 text-primary-blue group-hover:text-accent-red transition-colors duration-500" />
                </div>
            </div>
            <h3 className="text-2xl font-black font-heading text-primary-blue mb-4 tracking-tighter uppercase">{title}</h3>
            <p className="text-slate-500 font-medium leading-relaxed mb-6">{desc}</p>
            {subItems && (
                <div className="grid grid-cols-1 gap-3">
                    {subItems.map((item, idx) => (
                        <div key={idx} className="flex items-center gap-3 px-4 py-2 bg-slate-50 rounded-xl border border-slate-100 group-hover:bg-white group-hover:border-accent-red/20 transition-all duration-500">
                            <CheckCircle2 className="w-4 h-4 text-accent-red" />
                            <span className="text-[10px] font-black uppercase tracking-widest text-primary-blue">{item}</span>
                        </div>
                    ))}
                </div>
            )}
        </div>
    </motion.div>
);

export const OurProcess = () => {
    const steps = [
        {
            number: "01",
            icon: Search,
            title: "Requirement Understanding",
            desc: "We dive deep into your specific needs, evaluating bulk quantities and customization requirements to ensure a perfect fit for your institution or brand."
        },
        {
            number: "02",
            icon: Palette,
            title: "Design & Customization",
            desc: "Our creative team crafts bespoke designs integrating your logos, color palettes, and patterns to reflect your unique institutional identity."
        },
        {
            number: "03",
            icon: Layers,
            title: "Fabric Selection",
            desc: "Choose from our extensive library of high-performance fabrics, curated for ultimate comfort, industrial-grade durability, and breathability."
        },
        {
            number: "04",
            icon: Factory,
            title: "In-House Manufacturing",
            desc: "Every garment is produced within our state-of-the-art facility, ensuring total control over the production cycle.",
            subItems: ["Precision Stitching", "Advanced Printing", "Bespoke Embroidery"]
        },
        {
            number: "05",
            icon: ShieldCheck,
            title: "Quality Check",
            desc: "Rigorous quality inspection at every stage. We ensure every stitch and print meets our zero-defect institutional standards."
        },
        {
            number: "06",
            icon: Truck,
            title: "Delivery",
            desc: "Our streamlined logistics network ensures timely, efficient, and secure delivery for all bulk and custom orders nationwide."
        }
    ];

    return (
        <div className="pt-16 pb-24 px-6 bg-white overflow-hidden">
            <div className="max-w-7xl mx-auto">
                <SectionWrapper className="mb-24 text-center">
                    <span className="inline-flex items-center gap-3 px-6 py-2 bg-accent-red/5 text-accent-red font-black tracking-[0.3em] uppercase text-[10px] rounded-full border border-accent-red/10 shadow-sm mb-6">
                        <div className="w-1.5 h-1.5 bg-accent-red rounded-full animate-pulse" />
                        How We Work
                    </span>
                    <h1 className="text-5xl md:text-7xl font-black font-heading text-primary-blue mt-4 mb-8 tracking-tighter leading-[0.9]">
                        Our Industrial <br />
                        <span className="text-transparent bg-clip-text bg-linear-to-r from-accent-red to-red-600">Workflow Process.</span>
                    </h1>
                    <p className="max-w-2xl mx-auto text-slate-500 text-lg font-medium leading-relaxed">
                        Precision, quality, and transparency at every step. Here is how we turn your vision into high-performance apparel.
                    </p>
                </SectionWrapper>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 relative">
                    {/* Decorative line for desktop */}
                    <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-slate-100 -z-10 -translate-y-1/2 opacity-50" />
                    
                    {steps.map((step, idx) => (
                        <StepCard key={idx} {...step} />
                    ))}
                </div>

                {/* Excellence Section */}
                <SectionWrapper className="mt-32">
                    <div className="bg-primary-blue rounded-[4rem] p-12 md:p-20 text-white relative overflow-hidden shadow-2xl">
                        <div className="absolute top-0 right-0 w-96 h-96 bg-accent-red/10 rounded-full blur-[100px] -mr-48 -mt-48" />
                        <div className="grid lg:grid-cols-2 gap-16 items-center relative z-10">
                            <div>
                                <h2 className="text-4xl font-black font-heading mb-8 tracking-tight uppercase">Why Our Process <br />Works?</h2>
                                <p className="text-slate-300 text-lg font-medium leading-relaxed mb-10">
                                    By maintaining a fully integrated setup, we eliminate third-party delays and quality variances. Every stage from initial concept to final delivery is handled by our expert team.
                                </p>
                                <div className="grid grid-cols-2 gap-6">
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center">
                                            <Zap className="text-accent-red w-5 h-5" />
                                        </div>
                                        <span className="text-[10px] font-black uppercase tracking-widest text-slate-100">Faster TAT</span>
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center">
                                            <ShieldCheck className="text-accent-red w-5 h-5" />
                                        </div>
                                        <span className="text-[10px] font-black uppercase tracking-widest text-slate-100">Strict QC</span>
                                    </div>
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="p-8 bg-white/5 border border-white/10 rounded-3xl text-center">
                                    <Scissors className="w-8 h-8 mx-auto mb-4 text-accent-red opacity-50" />
                                    <span className="block text-2xl font-black font-heading mb-1">100%</span>
                                    <span className="text-[9px] font-black uppercase tracking-widest text-slate-400">In-house</span>
                                </div>
                                <div className="p-8 bg-white/5 border border-white/10 rounded-3xl text-center">
                                    <PenTool className="w-8 h-8 mx-auto mb-4 text-accent-red opacity-50" />
                                    <span className="block text-2xl font-black font-heading mb-1">Bespoke</span>
                                    <span className="text-[9px] font-black uppercase tracking-widest text-slate-400">Customized</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </SectionWrapper>
            </div>
        </div>
    );
};
