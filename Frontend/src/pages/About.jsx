import React from 'react';
import { motion } from 'framer-motion';
import { Target, Eye, PenTool, ShieldCheck, Microscope, HeartHandshake } from 'lucide-react';
import { SectionWrapper } from '../components/SectionWrapper';

const PhilosophyCard = ({ icon: Icon, title, text }) => (
    <div className="p-10 bg-white rounded-3xl border border-gray-100 hover:shadow-xl transition-all duration-500 group">
        <div className="w-16 h-16 bg-sky-blue-light text-coffee rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
            <Icon className="w-8 h-8" />
        </div>
        <h3 className="text-2xl font-bold font-heading text-coffee-dark mb-4">{title}</h3>
        <p className="text-gray-600 leading-relaxed">{text}</p>
    </div>
);

export const About = () => {
    return (
        <div className="pt-32 pb-24 px-6 bg-white overflow-hidden">
            <div className="max-w-7xl mx-auto">
                {/* Intro */}
                <div className="grid lg:grid-cols-2 gap-20 items-center mb-32">
                    <SectionWrapper>
                        <span className="inline-block px-4 py-1.5 bg-sky-blue-light text-coffee-dark text-xs font-bold tracking-widest uppercase rounded-full mb-6">
                            Our Legacy
                        </span>
                        <h1 className="text-4xl md:text-6xl font-bold font-heading text-coffee-dark mb-8 leading-[1.1]">
                            Crafting Excellence <br />
                            <span className="text-sky-blue-dark text-4xl md:text-5xl">in Every Single Stitch.</span>
                        </h1>
                        <p className="text-gray-600 text-lg leading-relaxed mb-8">
                            Founded on the pillars of precision and integrity, Fusion Sports Wear Pvt Ltd has evolved from a small boutique workshop into one of India’s premier institutional manufacturing facilities.
                        </p>
                        <div className="grid grid-cols-2 gap-8 py-8 border-t border-gray-100">
                            <div>
                                <h4 className="text-3xl font-bold text-coffee mb-1">15+</h4>
                                <p className="text-xs text-gray-500 uppercase font-bold tracking-widest">Years of Expertise</p>
                            </div>
                            <div>
                                <h4 className="text-3xl font-bold text-coffee mb-1">100%</h4>
                                <p className="text-xs text-gray-500 uppercase font-bold tracking-widest">In-house Production</p>
                            </div>
                        </div>
                    </SectionWrapper>
                    <div className="relative">
                        <div className="absolute inset-0 bg-coffee rounded-[3rem] rotate-3 -z-10" />
                        <img
                            src="https://images.unsplash.com/photo-1558444479-c84825d2ea40?auto=format&fit=crop&q=80&w=1000"
                            alt="Manufacturing"
                            className="rounded-[3rem] shadow-2xl w-full aspect-square object-cover"
                        />
                    </div>
                </div>

                {/* Vision & Mission */}
                <div className="grid md:grid-cols-2 gap-8 mb-32">
                    <div className="bg-coffee-dark p-12 md:p-16 rounded-[3rem] text-white overflow-hidden relative">
                        <Target className="absolute top-10 right-10 w-32 h-32 text-white/5" />
                        <h2 className="text-3xl font-bold font-heading mb-6 flex items-center gap-4">
                            <Target className="text-sky-blue" /> Vision
                        </h2>
                        <p className="text-gray-300 text-xl leading-relaxed">
                            To be the global benchmark for institutional garmenting—where cutting-edge technology meets human craftsmanship to define brand identities.
                        </p>
                    </div>
                    <div className="bg-coffee-pale p-12 md:p-16 rounded-[3rem] text-coffee-dark overflow-hidden relative">
                        <Eye className="absolute top-10 right-10 w-32 h-32 text-coffee/5" />
                        <h2 className="text-3xl font-bold font-heading mb-6 flex items-center gap-4">
                            <Eye className="text-coffee" /> Mission
                        </h2>
                        <p className="text-gray-600 text-xl leading-relaxed">
                            Empowering institutions with durable, comfortable, and aesthetically superior apparel through transparent and highly efficient manufacturing processes.
                        </p>
                    </div>
                </div>

                {/* Philosophy */}
                <SectionWrapper className="mb-32">
                    <div className="text-center max-w-2xl mx-auto mb-20">
                        <h2 className="text-3xl md:text-5xl font-bold font-heading text-coffee-dark mb-6">Our Philosophy</h2>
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
