import React from 'react';
import { SectionWrapper } from '../components/SectionWrapper';
import { Factory, Cpu, Zap, Truck, ShieldCheck, Microscope } from 'lucide-react';

const InfraCard = ({ title, img, desc, spec }) => (
    <div className="group rounded-[2.5rem] overflow-hidden bg-white border border-gray-100 hover:shadow-2xl transition-all duration-500">
        <div className="h-64 overflow-hidden relative">
            <img src={img} alt={title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
            <div className="absolute top-6 left-6 px-4 py-2 bg-white/90 backdrop-blur rounded-full text-xs font-bold text-coffee-dark shadow-sm">
                {spec}
            </div>
        </div>
        <div className="p-10">
            <h3 className="text-2xl font-bold font-heading text-coffee-dark mb-4">{title}</h3>
            <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
        </div>
    </div>
);

export const Infrastructure = () => {
    return (
        <div className="pt-32 pb-24 px-6 bg-white min-h-screen">
            <div className="max-w-7xl mx-auto">
                <SectionWrapper className="mb-24 text-center">
                    <span className="text-sky-blue-dark font-bold tracking-widest uppercase text-xs">Scale & Capacity</span>
                    <h1 className="text-4xl md:text-5xl font-bold font-heading text-coffee-dark mt-4 mb-6">Our Production Ecosystem</h1>
                    <p className="text-gray-500 max-w-2xl mx-auto">Spread across two specialized units, our facility is engineered for speed, accuracy, and worker safety.</p>
                </SectionWrapper>

                <div className="grid lg:grid-cols-2 gap-12 mb-20">
                    <InfraCard
                        title="Unit 1: The Garmenting Hub"
                        img="https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&q=80&w=1000"
                        spec="30,000 SQ. FT."
                        desc="Housing our main assembly lines with over 200 automated Juki machines, the cutting department, and the centralized planning office."
                    />
                    <InfraCard
                        title="Unit 2: The Branding Lab"
                        img="https://images.unsplash.com/photo-1581093458791-9f3c3900df4b?auto=format&fit=crop&q=80&w=1000"
                        spec="20,000 SQ. FT."
                        desc="A climate-controlled environment dedicated to DTF, Sublimation, and Screen printing to ensure dust-free, perfect ink application."
                    />
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                    {[
                        { icon: Cpu, label: '300+ Automated Machines' },
                        { icon: Zap, label: 'Dual Power Backup Unit' },
                        { icon: Microscope, label: 'R&D Design Studio' },
                        { icon: Truck, label: 'Transit Storage for 100k Units' }
                    ].map((item, i) => (
                        <div key={i} className="p-8 rounded-3xl bg-gray-50 text-center flex flex-col items-center gap-4">
                            <item.icon className="w-8 h-8 text-coffee" />
                            <p className="text-xs font-bold text-coffee-dark uppercase tracking-tight">{item.label}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};
