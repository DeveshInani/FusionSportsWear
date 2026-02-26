import React from 'react';
import { SectionWrapper } from '../components/SectionWrapper';
import { ShieldCheck, Crosshair, Users, FlaskConical, Search, CheckCircle } from 'lucide-react';

const QAItem = ({ icon: Icon, title, desc }) => (
    <div className="flex gap-6 p-8 rounded-[2rem] border border-gray-100 hover:border-coffee/30 transition-all">
        <div className="w-14 h-14 bg-coffee-pale text-coffee rounded-2xl flex items-center justify-center flex-shrink-0">
            <Icon className="w-7 h-7" />
        </div>
        <div>
            <h3 className="text-xl font-bold font-heading text-coffee-dark mb-2">{title}</h3>
            <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
        </div>
    </div>
);

export const Quality = () => {
    return (
        <div className="pt-32 pb-24 px-6 bg-white min-h-screen">
            <div className="max-w-7xl mx-auto">
                <SectionWrapper className="mb-24">
                    <div className="grid lg:grid-cols-2 gap-20 items-center">
                        <div>
                            <span className="text-coffee font-bold tracking-widest uppercase text-xs">Zero Defect Policy</span>
                            <h1 className="text-4xl md:text-6xl font-bold font-heading text-coffee-dark mt-4 mb-8">Uncompromising Quality Assurance</h1>
                            <p className="text-gray-600 text-lg leading-relaxed mb-10">
                                Quality isn't just a final step at Fusion Sports Wear; it's a fundamental mindset. Our 4-layer inspection system ensures that every product reaching our clients exceeds institutional standards.
                            </p>
                            <div className="space-y-4">
                                {['Shrinkage & Pilling Tested', 'Color Fastness Certified', 'Precision Dimensional Stability', 'Reinforced Stress-Point Stitching'].map((item, i) => (
                                    <div key={i} className="flex items-center gap-3 text-coffee-dark font-medium">
                                        <CheckCircle className="text-sky-blue w-5 h-5 flex-shrink-0" />
                                        {item}
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="relative">
                            <div className="absolute -inset-4 border-2 border-dashed border-sky-blue/30 rounded-[3rem] -z-10 animate-spin-slow" />
                            <img
                                src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=1000"
                                alt="Quality Control"
                                className="rounded-[3rem] shadow-2xl w-full"
                            />
                        </div>
                    </div>
                </SectionWrapper>

                <div className="grid md:grid-cols-2 gap-8">
                    <QAItem
                        icon={FlaskConical}
                        title="Raw Fabric Analytics"
                        desc="We test every roll of fabric for GSM accuracy, blend ratio, and tactile comfort before it hits the cutting table."
                    />
                    <QAItem
                        icon={Crosshair}
                        title="Pattern Calibration"
                        desc="Computer-aided grading ensures that a 'Medium' today is identical to a 'Medium' five years from now."
                    />
                    <QAItem
                        icon={Search}
                        title="In-Line Spot Checks"
                        desc="Our roaming QC supervisors perform random inspections every hour to catch needle drops or tension issues immediately."
                    />
                    <QAItem
                        icon={ShieldCheck}
                        title="Final Hand-Inspection"
                        desc="Every single garment is hand-folded, trimmed of excess thread, and checked against the master tech-pack."
                    />
                </div>
            </div>
        </div>
    );
};
