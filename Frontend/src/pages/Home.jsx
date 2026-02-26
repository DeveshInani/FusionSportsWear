import React from 'react';
import { motion } from 'framer-motion';
import { ChevronRight, ShieldCheck, Factory, Printer, Truck, Users, School, Building2, Palmtree, UserRoundSearch } from 'lucide-react';
import { SectionWrapper } from '../components/SectionWrapper';
import { Hero3D } from '../components/Hero3D';
import { Link } from 'react-router-dom';

const ServiceCard = ({ icon: Icon, title, description }) => (
    <div className="bg-white p-8 rounded-radius-custom shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300 group">
        <div className="w-14 h-14 bg-sky-blue-light text-coffee rounded-xl flex items-center justify-center mb-6 group-hover:bg-coffee group-hover:text-white transition-colors duration-300">
            <Icon className="w-7 h-7" />
        </div>
        <h3 className="text-xl font-bold mb-3 font-heading text-coffee-dark">{title}</h3>
        <p className="text-gray-600 text-sm leading-relaxed">{description}</p>
    </div>
);

const CapabilityItem = ({ title, img }) => (
    <div className="relative group overflow-hidden rounded-radius-custom aspect-[4/3] bg-gray-200">
        <div className="absolute inset-0 bg-gradient-to-t from-coffee-dark/80 via-transparent to-transparent z-10" />
        <img
            src={img}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute bottom-6 left-6 z-20">
            <h4 className="text-white font-bold text-lg font-heading">{title}</h4>
        </div>
    </div>
);

export const Home = () => {
    return (
        <div className="overflow-x-hidden">
            {/* Hero Section */}
            <section className="relative min-h-screen flex items-center pt-20 pb-32 px-6">
                <Hero3D />
                <div className="max-w-7xl mx-auto w-full">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 1 }}
                        className="max-w-2xl"
                    >
                        <span className="inline-block px-4 py-1.5 bg-coffee/10 text-coffee text-xs font-bold tracking-widest uppercase rounded-full mb-6">
                            Industrial Grade Manufacturing
                        </span>
                        <h1 className="text-5xl lg:text-7xl font-bold font-heading text-coffee-dark leading-[1.1] mb-8">
                            Premium Sportswear <br />
                            <span className="text-sky-blue-dark">& Uniform Solutions</span>
                        </h1>
                        <p className="text-lg text-gray-600 mb-10 leading-relaxed max-w-xl">
                            Partner with India's most trusted bulk manufacturing facility. We supply high-performance uniforms and sportswear to schools, corporate giants, and premium institutions nationwide.
                        </p>
                        <div className="flex flex-wrap gap-4">
                            <Link to="/catalogue" className="px-8 py-4 bg-coffee text-white font-bold rounded-radius-custom flex items-center gap-2 hover:bg-coffee-dark transition-all shadow-lg hover:-translate-y-1">
                                View Catalogue <ChevronRight className="w-5 h-5" />
                            </Link>
                            <Link to="/contact" className="px-8 py-4 border-2 border-coffee text-coffee font-bold rounded-radius-custom hover:bg-coffee-pale transition-all">
                                Get a Quote
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Stats / Highlight Bar */}
            <div className="bg-coffee-pale py-12 px-6">
                <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
                    {[
                        { label: 'Annual Production', value: '2M+' },
                        { label: 'Institutional Clients', value: '500+' },
                        { label: 'Quality Check Points', value: '24' },
                        { label: 'States Served', value: '28' },
                    ].map((stat, i) => (
                        <div key={i} className="text-center">
                            <div className="text-3xl font-bold text-coffee mb-1 font-heading">{stat.value}</div>
                            <div className="text-xs text-gray-500 uppercase tracking-widest font-semibold">{stat.label}</div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Who We Serve */}
            <SectionWrapper className="py-24 px-6 bg-white" id="who-we-serve">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold font-heading text-coffee-dark mb-6">Partners for Institutional Excellence</h2>
                        <p className="text-gray-600">We understand the specific requirements of different sectors, providing tailored garments that combine comfort, durability, and brand identity.</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        <ServiceCard
                            icon={School}
                            title="Schools & Colleges"
                            description="Durable, breathable, and uniform apparel designed for the active academic life."
                        />
                        <ServiceCard
                            icon={Building2}
                            title="Corporate Entities"
                            description="Premium office wear and event apparel that reflects your corporate professional values."
                        />
                        <ServiceCard
                            icon={Palmtree}
                            title="Sports Academies"
                            description="Technical performance gear optimized for high-intensity training and competition."
                        />
                        <ServiceCard
                            icon={Users}
                            title="Hospitals & Clinics"
                            description="Anti-microbial, hygienic, and comfortable scrubs and aprons for healthcare heroes."
                        />
                        <ServiceCard
                            icon={ShieldCheck}
                            title="Security & Police"
                            description="Tactical-grade, reinforced uniforms that withstand the toughest field environments."
                        />
                        <ServiceCard
                            icon={UserRoundSearch}
                            title="Custom Bulk Orders"
                            description="Consult with our designers for unique requirements and private label manufacturing."
                        />
                    </div>
                </div>
            </SectionWrapper>

            {/* Our Capabilities */}
            <SectionWrapper className="py-24 px-6 bg-coffee-pale/30" id="capabilities">
                <div className="max-w-7xl mx-auto">
                    <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
                        <div>
                            <h2 className="text-3xl md:text-4xl font-bold font-heading text-coffee-dark mb-8">Integrated Manufacturing <br />Under One Roof</h2>
                            <div className="space-y-6">
                                {[
                                    { icon: Factory, title: 'Precision Stitching', desc: 'Japanese automated machinery for consistent seam strength and clean finishes.' },
                                    { icon: Printer, title: 'Next-Gen Printing', desc: 'Specialized DTF, Screen, and Sublimation units for vibrant, long-lasting branding.' },
                                    { icon: Truck, title: 'Global Logistics', desc: 'Secure packaging and reliable distribution channels across domestic and intl markets.' },
                                ].map((cap, i) => (
                                    <div key={i} className="flex gap-6">
                                        <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center flex-shrink-0 shadow-sm border border-coffee/10">
                                            <cap.icon className="text-coffee w-6 h-6" />
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-lg mb-1">{cap.title}</h4>
                                            <p className="text-gray-600 text-sm leading-relaxed">{cap.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-4 pt-8">
                                <CapabilityItem title="Sublimation Tech" img="https://images.unsplash.com/photo-1620012253295-c05717270389?auto=format&fit=crop&q=80&w=800" />
                                <CapabilityItem title="Embroidery" img="https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&q=80&w=800" />
                            </div>
                            <div className="space-y-4">
                                <CapabilityItem title="DTF Printing" img="https://images.unsplash.com/photo-1521124634033-ec9cf9758774?auto=format&fit=crop&q=80&w=800" />
                                <CapabilityItem title="Garmenting" img="https://images.unsplash.com/photo-1516762689617-e1cffcef479d?auto=format&fit=crop&q=80&w=800" />
                            </div>
                        </div>
                    </div>
                </div>
            </SectionWrapper>

            {/* CTA Section */}
            <SectionWrapper className="py-24 px-6">
                <div className="max-w-7xl mx-auto">
                    <div className="bg-coffee-dark rounded-[2rem] p-12 md:p-20 text-center relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-sky-blue/10 rounded-full -mr-32 -mt-32 blur-3xl" />
                        <div className="absolute bottom-0 left-0 w-64 h-64 bg-coffee-light/10 rounded-full -ml-32 -mb-32 blur-3xl" />

                        <div className="relative z-10">
                            <h2 className="text-3xl md:text-5xl font-bold font-heading text-white mb-8">Ready to define your brand's <br className="hidden md:block" /> identity in high-quality fabric?</h2>
                            <p className="text-coffee-pale/70 text-lg mb-12 max-w-2xl mx-auto">
                                Request our complete swatches kit and physical product samples today.
                            </p>
                            <div className="flex flex-wrap justify-center gap-6">
                                <button className="px-10 py-4 bg-sky-blue text-coffee-dark font-bold rounded-radius-custom hover:bg-white transition-all shadow-lg">
                                    Request Swatch Kit
                                </button>
                                <Link to="/contact" className="px-10 py-4 border-2 border-white text-white font-bold rounded-radius-custom hover:bg-white/10 transition-all">
                                    Consult an Expert
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </SectionWrapper>
        </div>
    );
};
