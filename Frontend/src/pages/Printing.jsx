import React from 'react';
import { SectionWrapper } from '../components/SectionWrapper';
import { Printer, Zap, Palette, Droplets, Ruler, Star } from 'lucide-react';

const TechCard = ({ icon: Icon, title, desc, qualities }) => (
    <div className="p-10 bg-white rounded-[2rem] border border-gray-100 hover:shadow-2xl transition-all duration-500 group">
        <div className="w-16 h-16 bg-sky-blue-light text-coffee-dark rounded-2xl flex items-center justify-center mb-8 group-hover:bg-coffee group-hover:text-white transition-all duration-300">
            <Icon className="w-8 h-8" />
        </div>
        <h3 className="text-2xl font-bold font-heading text-coffee-dark mb-4">{title}</h3>
        <p className="text-gray-600 mb-8 leading-relaxed">{desc}</p>
        <div className="flex flex-wrap gap-2">
            {qualities.map((q, i) => (
                <span key={i} className="px-3 py-1 bg-gray-50 text-gray-500 text-[10px] font-bold uppercase tracking-wider rounded-md border border-gray-100">
                    {q}
                </span>
            ))}
        </div>
    </div>
);

export const Printing = () => {
    return (
        <div className="pt-32 pb-24 px-6 bg-white min-h-screen">
            <div className="max-w-7xl mx-auto">
                <SectionWrapper className="mb-24 text-center">
                    <span className="text-coffee font-bold tracking-widest uppercase text-xs">Vibrant Branding</span>
                    <h1 className="text-4xl md:text-5xl font-bold font-heading text-coffee-dark mt-4 mb-6">Innovative Printing Solutions</h1>
                    <p className="text-gray-500 max-w-2xl mx-auto">We use high-grade inks and automated machinery to ensure your logo stays as fresh as the garment, even after 100+ washes.</p>
                </SectionWrapper>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
                    <TechCard
                        icon={Zap}
                        title="DTF (Direct to Film)"
                        desc="The latest in garment decoration. Perfect for multi-color logos and small batches with incredible detail and stretchability."
                        qualities={['High Detail', 'No Color Limit', 'Wash Resistant']}
                    />
                    <TechCard
                        icon={Droplets}
                        title="Digital Sublimation"
                        desc="Best for performance jerseys. The ink becomes part of the fabric, ensuring zero breathability loss and vibrant full-coverage prints."
                        qualities={['Odorless', 'Permanent', 'Breathable']}
                    />
                    <TechCard
                        icon={Printer}
                        title="Industrial Screen Printing"
                        desc="The gold standard for bulk orders. Cost-effective with thick, durable ink layers that pop on any fabric color."
                        qualities={['Bulk Optimized', 'High Vibe', 'Low Cost']}
                    />
                    <TechCard
                        icon={Palette}
                        title="High-Density (3D)"
                        desc="Add a premium tactile feel to your branding. Raises the print surface for a sophisticated, executive look."
                        qualities={['Textured', 'Premium', 'Unique']}
                    />
                    <TechCard
                        icon={Star}
                        title="Computerized Embroidery"
                        desc="20-head Tajima machines for clean, tight stitching on corporate polos, jackets, and premium uniforms."
                        qualities={['Classic', 'Durable', 'Corporate']}
                    />
                    <TechCard
                        icon={Ruler}
                        title="Vinyl Heat Press"
                        desc="Ideal for individual names and numbers on sports jerseys. Precision cut for a professional athletic finish."
                        qualities={['Personalized', 'Sharp', 'Athletic']}
                    />
                </div>
            </div>
        </div>
    );
};
