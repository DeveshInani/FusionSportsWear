import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Cpu, Scissors, Layers, CheckCircle2, PackageCheck,
    Printer, Zap, Palette, Droplets, Ruler, Star,
    ShieldCheck, Crosshair, FlaskConical, Search,
    Factory, Truck, Microscope
} from 'lucide-react';
import { SectionWrapper } from '@/components/common/SectionWrapper';

const tabs = [
    { id: 'manufacturing', label: 'Manufacturing', icon: Factory },
    { id: 'printing', label: 'Printing', icon: Printer },
    { id: 'quality', label: 'Quality', icon: ShieldCheck },
    { id: 'infrastructure', label: 'Infrastructure', icon: Cpu },
];

const ProcessStep = ({ number, title, desc, icon: Icon }) => (
    <div className="flex gap-8 items-start">
        <div className="flex-shrink-0 w-16 h-16 bg-primary-blue text-white rounded-2xl flex items-center justify-center text-2xl font-black font-heading relative shadow-xl shadow-primary-blue/20">
            <Icon className="w-8 h-8 opacity-20 absolute text-accent-red" />
            {number}
        </div>
        <div className="pt-2">
            <h3 className="text-xl font-black font-heading text-primary-blue mb-2 tracking-tight uppercase text-sm">{title}</h3>
            <p className="text-slate-500 leading-relaxed font-medium">{desc}</p>
        </div>
    </div>
);

const TechCard = ({ icon: Icon, title, desc, qualities }) => (
    <div className="p-10 bg-white rounded-[2.5rem] border border-gray-100 hover:shadow-2xl hover:shadow-primary-blue/5 transition-all duration-500 group">
        <div className="w-14 h-14 bg-slate-50 text-primary-blue rounded-2xl border border-slate-100 flex items-center justify-center mb-8 group-hover:bg-accent-red group-hover:text-white transition-all duration-500 shadow-inner">
            <Icon className="w-7 h-7" />
        </div>
        <h3 className="text-xl font-black font-heading text-primary-blue mb-4 tracking-tight">{title}</h3>
        <p className="text-slate-500 mb-8 text-sm leading-relaxed font-medium">{desc}</p>
        <div className="flex flex-wrap gap-2">
            {qualities.map((q, i) => (
                <span key={i} className="px-2 py-1 bg-gray-50 text-gray-500 text-[10px] font-bold uppercase tracking-wider rounded-md border border-gray-100">
                    {q}
                </span>
            ))}
        </div>
    </div>
);

const QAItem = ({ icon: Icon, title, desc }) => (
    <div className="flex gap-6 p-8 rounded-[2rem] border border-slate-100 hover:border-primary-blue/30 transition-all bg-white shadow-sm">
        <div className="w-14 h-14 bg-slate-50 text-primary-blue border border-slate-100 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-inner">
            <Icon className="w-7 h-7" />
        </div>
        <div>
            <h3 className="text-sm font-black font-heading text-primary-blue mb-2 tracking-tight uppercase">{title}</h3>
            <p className="text-slate-400 text-[10px] font-medium leading-relaxed uppercase tracking-widest">{desc}</p>
        </div>
    </div>
);

const InfraCard = ({ title, img, desc, spec }) => (
    <div className="group rounded-[2.5rem] overflow-hidden bg-white border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-500">
        <div className="h-64 overflow-hidden relative">
            <img src={img} alt={title} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
            <div className="absolute top-6 left-6 px-5 py-2 bg-white/90 backdrop-blur-xl rounded-full text-[10px] font-black text-primary-blue shadow-xl uppercase tracking-[0.2em] border border-white/20">
                {spec}
            </div>
        </div>
        <div className="p-10">
            <h3 className="text-2xl font-black font-heading text-primary-blue mb-4 tracking-tighter leading-tight">{title}</h3>
            <p className="text-slate-500 text-sm leading-relaxed font-medium">{desc}</p>
        </div>
    </div>
);

export const More = () => {
    const [activeTab, setActiveTab] = useState('manufacturing');

    const renderContent = () => {
        switch (activeTab) {
            case 'manufacturing':
                return (
                    <motion.div
                        key="manufacturing"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="space-y-16"
                    >
                        <div className="text-center max-w-3xl mx-auto">
                            <h2 className="text-4xl font-black font-heading text-primary-blue mb-4 tracking-tighter">Standard Operating Procedure</h2>
                            <p className="text-slate-500 font-medium">How we turn raw yarn into high-performance garments with institutional precision.</p>
                        </div>
                        <div className="grid md:grid-cols-2 gap-12 relative">
                            <div className="hidden md:block absolute left-[31px] top-8 bottom-8 w-0.5 bg-gray-100 -z-10" />
                            <div className="space-y-12">
                                <ProcessStep number="01" icon={Layers} title="Fabric Sourcing & Testing" desc="We source premium yarns and knit them in-house or via trusted partners." />
                                <ProcessStep number="02" icon={Cpu} title="CAD Pattern Making" desc="Advanced CAD software ensures zero fabric wastage and a consistent fit." />
                                <ProcessStep number="03" icon={Scissors} title="Precision Cutting" desc="Automated cutting systems for high-volume accuracy and clean edges." />
                            </div>
                            <div className="space-y-12 md:mt-16">
                                <ProcessStep number="04" icon={Layers} title="Garment Construction" desc="High-speed machines for reinforced seams and industrial durability." />
                                <ProcessStep number="05" icon={CheckCircle2} title="In-Line QC Inspections" desc="Quality supervisors check garments at every 5th workstation." />
                                <ProcessStep number="06" icon={PackageCheck} title="Finishing & Ironing" desc="Industrial steam ironing and personalized labeling." />
                            </div>
                        </div>
                    </motion.div>
                );
            case 'printing':
                return (
                    <motion.div
                        key="printing"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="space-y-12"
                    >
                        <div className="text-center max-w-3xl mx-auto">
                            <h2 className="text-4xl font-black font-heading text-primary-blue mb-4 tracking-tighter">Innovative Printing Solutions</h2>
                            <p className="text-slate-500 font-medium">From DTF to high-density 3D effects, we bring your branding to life.</p>
                        </div>
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                            <TechCard icon={Zap} title="DTF (Direct to Film)" desc="Perfect for multi-color logos and small batches with incredible detail." qualities={['High Detail', 'Wash Resistant']} />
                            <TechCard icon={Droplets} title="Digital Sublimation" desc="Ink becomes part of the fabric, ensuring zero breathability loss." qualities={['Permanent', 'Breathable']} />
                            <TechCard icon={Printer} title="Industrial Screen Printing" desc="The gold standard for bulk orders. Cost-effective and durable." qualities={['Bulk Optimized', 'Low Cost']} />
                            <TechCard icon={Palette} title="High-Density (3D)" desc="Raises the print surface for a sophisticated, executive look." qualities={['Premium', 'Unique']} />
                            <TechCard icon={Star} title="Computerized Embroidery" desc="20-head Tajima machines for clean, tight corporate stitching." qualities={['Classic', 'Corporate']} />
                            <TechCard icon={Ruler} title="Vinyl Heat Press" desc="Ideal for individual names and numbers on sports jerseys." qualities={['Sharp', 'Athletic']} />
                        </div>
                    </motion.div>
                );
            case 'quality':
                return (
                    <motion.div
                        key="quality"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="space-y-12"
                    >
                        <div className="grid lg:grid-cols-2 gap-12 items-center">
                            <div>
                                <h2 className="text-4xl font-black font-heading text-primary-blue mb-8 tracking-tighter leading-tight">Uncompromising <br /> Quality Assurance</h2>
                                <p className="text-slate-500 leading-relaxed mb-10 font-medium">
                                    Our 4-layer inspection system ensures that every product reaching our clients exceeds institutional standards.
                                </p>
                                <div className="space-y-4">
                                    {['Shrinkage & Pilling Tested', 'Color Fastness Certified', 'Dimensional Stability'].map((item, i) => (
                                        <div key={i} className="flex items-center gap-4 text-primary-blue font-black uppercase text-xs tracking-widest pl-2 border-l-2 border-accent-red/20 text-left">
                                            <CheckCircle2 className="text-accent-red w-5 h-5" />
                                            {item}
                                        </div>
                                    ))}
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <QAItem icon={FlaskConical} title="Fabric Analytics" desc="GSM accuracy & blend ratio tests." />
                                <QAItem icon={Crosshair} title="Pattern Grading" desc="Digital calibration for fit." />
                                <QAItem icon={Search} title="Spot Checks" desc="Roaming QC audits hourly." />
                                <QAItem icon={ShieldCheck} title="Final Hand Prep" desc="100% individual inspection." />
                            </div>
                        </div>
                    </motion.div>
                );
            case 'infrastructure':
                return (
                    <motion.div
                        key="infrastructure"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="space-y-12"
                    >
                        <div className="grid lg:grid-cols-2 gap-10">
                            <InfraCard title="Unit 1: The Garmenting Hub" img="https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&q=80&w=1000" spec="30,000 SQ. FT." desc="Housing our main assembly lines with over 200 automated Juki machines." />
                            <InfraCard title="Unit 2: The Branding Lab" img="https://images.unsplash.com/photo-1581093458791-9f3c3900df4b?auto=format&fit=crop&q=80&w=1000" spec="20,000 SQ. FT." desc="A climate-controlled environment dedicated to advanced printing tech." />
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                            {[
                                { icon: Cpu, label: '300+ Automated Machines' },
                                { icon: Zap, label: 'Dual Power Backup Unit' },
                                { icon: Microscope, label: 'R&D Design Studio' },
                                { icon: Truck, label: 'Transit Storage for 100k' }
                            ].map((item, i) => (
                                 <div key={i} className="p-8 rounded-[2rem] bg-white border border-slate-100 text-center flex flex-col items-center gap-6 shadow-sm hover:shadow-xl transition-all duration-500 group">
                                    <div className="w-14 h-14 bg-slate-50 text-primary-blue rounded-2xl flex items-center justify-center group-hover:bg-accent-red group-hover:text-white transition-all duration-500 shadow-inner">
                                        <item.icon className="w-7 h-7" />
                                    </div>
                                    <p className="text-[10px] font-black text-primary-blue uppercase tracking-widest leading-tight">{item.label}</p>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                );
            default:
                return null;
        }
    };

    return (
        <div className="pt-32 pb-24 px-6 bg-white min-h-screen">
            <div className="max-w-7xl mx-auto">
                <SectionWrapper className="mb-12 text-center">
                    <span className="inline-flex items-center gap-3 px-6 py-2 bg-accent-red/5 text-accent-red font-black tracking-[0.3em] uppercase text-[10px] rounded-full border border-accent-red/10 shadow-sm mb-6">
                        <div className="w-1.5 h-1.5 bg-accent-red rounded-full animate-pulse" />
                        Excellence in Motion
                    </span>
                    <h1 className="text-5xl md:text-7xl font-black font-heading text-primary-blue mt-4 mb-12 tracking-tighter leading-[0.9]">How We Deliver <br /><span className="text-transparent bg-clip-text bg-linear-to-r from-accent-red to-red-600">Institutional Quality.</span></h1>
                </SectionWrapper>

                {/* Tab Navigation */}
                <div className="flex flex-wrap justify-center gap-4 mb-20">
                    {tabs.map((tab) => {
                        const Icon = tab.icon;
                        const isActive = activeTab === tab.id;
                        return (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`flex items-center gap-4 px-10 py-4 rounded-full font-black uppercase text-[10px] tracking-widest transition-all shadow-xl active:scale-95 ${isActive
                                        ? 'bg-primary-blue text-white shadow-primary-blue/30 scale-110 z-10'
                                        : 'bg-white border border-slate-100 text-slate-400 hover:bg-slate-50 hover:text-primary-blue'
                                    }`}
                            >
                                <Icon className={`w-5 h-5 ${isActive ? 'text-accent-red' : 'text-slate-300'}`} />
                                {tab.label}
                            </button>
                        );
                    })}
                </div>

                {/* Content Area */}
                <div className="min-h-[500px]">
                    <AnimatePresence mode="wait">
                        {renderContent()}
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
};
