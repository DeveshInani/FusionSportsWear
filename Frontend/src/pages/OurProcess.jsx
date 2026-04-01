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
    Zap,
    Cpu,
    Target
} from 'lucide-react';
import { SectionWrapper } from '@/components/common/SectionWrapper';

const StepCard = ({ number, title, desc, icon: Icon, subItems, delay = 0 }) => (
    <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay }}
        viewport={{ once: true }}
        className="group relative p-12 bg-white rounded-[4rem] border border-slate-100 hover:shadow-[0_30px_70px_rgba(14,165,233,0.1)] hover:border-primary-blue/20 transition-all duration-700 overflow-hidden"
    >
        <div className="absolute top-0 right-0 w-32 h-32 bg-slate-50 rounded-full -mr-16 -mt-16 group-hover:scale-110 transition-transform duration-700" />
        <div className="relative z-10">
            <div className="flex items-center gap-6 mb-10">
                <div className="w-16 h-16 bg-primary-blue text-white rounded-2xl flex items-center justify-center text-2xl font-black font-heading shadow-xl shadow-primary-blue/20">
                    {number}
                </div>
                <div className="p-3 bg-slate-50 rounded-xl group-hover:bg-primary-blue/10 transition-colors duration-500">
                    <Icon className="w-6 h-6 text-primary-blue" />
                </div>
            </div>
            <h3 className="text-xl font-black font-heading text-slate-900 mb-6 tracking-tighter uppercase">{title}</h3>
            <p className="text-slate-500 font-medium leading-relaxed mb-8">{desc}</p>
            {subItems && (
                <div className="space-y-3">
                    {subItems.map((item, idx) => (
                        <div key={idx} className="flex items-center gap-4 px-5 py-3 bg-slate-50 rounded-2xl border border-slate-100 group-hover:bg-white group-hover:border-primary-blue/20 transition-all duration-500">
                            <CheckCircle2 className="w-4 h-4 text-accent-red" />
                            <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">{item}</span>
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
            title: "Requirement Analysis",
            desc: "Detailed evaluation of your requirements, volume needs, and design goals to plan perfect production."
        },
        {
            number: "02",
            icon: Palette,
            title: "Design Phase",
            desc: "Our creative phase where logos, colors, and patterns are combined to create your unique brand identity."
        },
        {
            number: "03",
            icon: Layers,
            title: "Fabric Selection",
            desc: "Choosing high-quality fabrics designed for comfort, breathability, and long-lasting durability for daily use."
        },
        {
            number: "04",
            icon: Factory,
            title: "In-House Production",
            desc: "Production within our in-house facility, ensuring high quality through modern manufacturing processes.",
            subItems: ["Precision Stitching", "Heat Transfer Printing", "Computerized Embroidery"]
        },
        {
            number: "05",
            icon: ShieldCheck,
            title: "Quality Check",
            desc: "Strict quality checks at every stage, inspecting every detail and seam to meet our high standards."
        },
        {
            number: "06",
            icon: Truck,
            title: "Reliable Delivery",
            desc: "Efficient and reliable nationwide delivery ensuring your order reaches you safely and on time."
        }
    ];

    return (
        <div className="pt-32 pb-24 px-6 bg-white selection:bg-primary-blue/10">
            <div className="max-w-7xl mx-auto">
                <SectionWrapper className="mb-32 text-center">
                    <div className="flex items-center justify-center gap-3 mb-8">
                        <span className="w-12 h-1 bg-primary-blue rounded-full" />
                        <span className="text-[10px] font-black uppercase tracking-[0.4em] text-primary-blue">Our Workflow</span>
                    </div>
                    <h1 className="text-6xl md:text-8xl font-black text-slate-900 mb-10 tracking-tighter leading-[0.85] uppercase">
                        Our Production <br />
                        <span className="text-primary-blue">Process</span> Hub.
                    </h1>
                    <p className="max-w-3xl mx-auto text-slate-500 text-xl font-medium leading-relaxed border-x-4 border-slate-50 px-12">
                        A clear, step-by-step process from initial enquiry to final delivery, ensuring a smooth and professional experience for your business.
                    </p>
                </SectionWrapper>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12 relative mb-40">
                    <div className="hidden lg:block absolute top-[20%] left-0 right-0 h-px bg-slate-100 -z-10 opacity-50" />
                    <div className="hidden lg:block absolute top-[60%] left-0 right-0 h-px bg-slate-100 -z-10 opacity-50" />
                    
                    {steps.map((step, idx) => (
                        <StepCard key={idx} {...step} delay={idx * 0.1} />
                    ))}
                </div>

                {/* Manufacturing Excellence */}
                <SectionWrapper>
                    <div className="bg-slate-900 rounded-[5rem] p-12 md:p-24 text-white relative overflow-hidden shadow-2xl group border border-white/5">
                        <div className="absolute top-0 right-0 w-[40rem] h-[40rem] bg-primary-blue/10 rounded-full blur-[120px] -mr-80 -mt-80 group-hover:bg-primary-blue/20 transition-all duration-[2s]" />
                        <div className="grid lg:grid-cols-2 gap-24 items-center relative z-10">
                            <div>
                                <div className="flex items-center gap-4 mb-8">
                                    <Target className="text-primary-blue w-8 h-8" />
                                    <span className="text-[10px] font-black uppercase tracking-[0.4em] text-primary-blue">Manufacturing Excellence</span>
                                </div>
                                <h2 className="text-4xl md:text-6xl font-black mb-10 tracking-tighter uppercase leading-[0.95]">Quality <br />Infrastructure.</h2>
                                <p className="text-slate-400 text-lg font-medium leading-relaxed mb-12 border-l-4 border-primary-blue pl-8">
                                    Handling everything in-house allows us to maintain strict quality control throughout the entire production process, from fabric selection to final check.
                                </p>
                                <div className="grid grid-cols-2 gap-10">
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center border border-white/10 group-hover:bg-primary-blue transition-all duration-700">
                                            <Zap className="text-primary-blue group-hover:text-white w-6 h-6" />
                                        </div>
                                        <div>
                                            <span className="block text-xl font-black tracking-tighter">Fast Delivery</span>
                                            <span className="text-[9px] font-black uppercase tracking-widest text-slate-500">Timely Production</span>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center border border-white/10 group-hover:bg-accent-red transition-all duration-700">
                                            <ShieldCheck className="text-accent-red group-hover:text-white w-6 h-6" />
                                        </div>
                                        <div>
                                            <span className="block text-xl font-black tracking-tighter">Quality Check</span>
                                            <span className="text-[9px] font-black uppercase tracking-widest text-slate-500">Committed to Quality</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-6">
                                <motion.div 
                                    whileHover={{ y: -10 }}
                                    className="p-10 bg-white/5 border border-white/10 rounded-[3rem] text-center backdrop-blur-sm shadow-2xl"
                                >
                                    <Cpu className="w-10 h-10 mx-auto mb-6 text-primary-blue opacity-50" />
                                    <span className="block text-4xl font-black font-heading mb-2 tracking-tighter">100%</span>
                                    <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">In-house Fabric</span>
                                </motion.div>
                                <motion.div 
                                    whileHover={{ y: -10 }}
                                    className="p-10 bg-white/5 border border-white/10 rounded-[3rem] text-center backdrop-blur-sm shadow-2xl translate-y-8"
                                >
                                    <PenTool className="w-10 h-10 mx-auto mb-6 text-accent-red opacity-50" />
                                    <span className="block text-4xl font-black font-heading mb-2 tracking-tighter">Custom</span>
                                    <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">Tailored Designs</span>
                                </motion.div>
                            </div>
                        </div>
                    </div>
                </SectionWrapper>
            </div>
        </div>
    );
};
