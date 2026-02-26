import React from 'react';
import { SectionWrapper } from '../components/SectionWrapper';
import { Cpu, Scissors, Layers, CheckCircle2, PackageCheck } from 'lucide-react';

const ProcessStep = ({ number, title, desc, icon: Icon }) => (
    <div className="flex gap-8 items-start">
        <div className="flex-shrink-0 w-16 h-16 bg-coffee-dark text-white rounded-2xl flex items-center justify-center text-2xl font-bold font-heading relative">
            <Icon className="w-8 h-8 opacity-20 absolute" />
            {number}
        </div>
        <div className="pt-2">
            <h3 className="text-xl font-bold font-heading text-coffee-dark mb-2">{title}</h3>
            <p className="text-gray-600 leading-relaxed">{desc}</p>
        </div>
    </div>
);

export const Manufacturing = () => {
    return (
        <div className="pt-32 pb-24 px-6 bg-white min-h-screen">
            <div className="max-w-7xl mx-auto">
                <SectionWrapper className="mb-24">
                    <div className="text-center max-w-3xl mx-auto mb-20">
                        <span className="text-sky-blue-dark font-bold tracking-widest uppercase text-xs">Standard Operating Procedure</span>
                        <h1 className="text-4xl md:text-5xl font-bold font-heading text-coffee-dark mt-4 mb-6">Our Manufacturing Workflow</h1>
                        <p className="text-gray-500">How we turn raw yarn into high-performance garments with institutional precision.</p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-16 lg:gap-24 relative">
                        {/* Background Line for Desktop */}
                        <div className="hidden md:block absolute left-[31px] top-8 bottom-8 w-0.5 bg-gray-100 -z-10" />

                        <div className="space-y-16">
                            <ProcessStep
                                number="01"
                                icon={Layers}
                                title="Fabric Sourcing & Testing"
                                desc="We source premium yarns and knit them in-house or via trusted partners. Every batch undergoes pilling, shrinkage, and color-fastness tests."
                            />
                            <ProcessStep
                                number="02"
                                icon={Cpu}
                                title="CAD Pattern Making"
                                desc="Our design team uses advanced CAD software to create precise markers, ensuring zero fabric wastage and a consistent fit across all sizes."
                            />
                            <ProcessStep
                                number="03"
                                icon={Scissors}
                                title="Precision Cutting"
                                desc="Using multi-ply automated cutting systems for high-volume accuracy and clean edges that prevent fraying."
                            />
                        </div>

                        <div className="space-y-16 lg:mt-32">
                            <ProcessStep
                                number="04"
                                icon={Layers}
                                title="Garment Construction"
                                desc="Our assembly lines use Juki & Brother high-speed machines with specialized attachments for reinforced seams and industrial durability."
                            />
                            <ProcessStep
                                number="05"
                                icon={CheckCircle2}
                                title="In-Line QC Inspections"
                                desc="Quality supervisors check garments at every 5th workstation to catch errors early. No defective piece moves to the next stage."
                            />
                            <ProcessStep
                                number="06"
                                icon={PackageCheck}
                                title="Finishing & Ironing"
                                desc="Industrial steam vacuum ironing and personalized labeling before final single-piece polybag packing."
                            />
                        </div>
                    </div>
                </SectionWrapper>
            </div>
        </div>
    );
};
