import React from 'react';
import { motion } from 'framer-motion';
import { 
    ChevronRight, 
    ShieldCheck, 
    Factory, 
    Printer, 
    Truck, 
    Users, 
    School, 
    Building2, 
    Trophy,
    CheckCircle2,
    Store,
    Scissors,
    Zap,
    MessageSquare
} from 'lucide-react';
import { SectionWrapper } from '@/components/common/SectionWrapper';
import { Hero3D } from '@/components/common/Hero3D';
import { Link } from 'react-router-dom';

const ServiceCard = ({ icon: Icon, title, items }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="bg-white p-10 rounded-[2.5rem] shadow-sm border border-slate-100 hover:shadow-2xl hover:border-accent-red/20 transition-all duration-500 group relative overflow-hidden"
    >
        <div className="absolute top-0 left-0 w-2 h-0 bg-accent-red group-hover:h-full transition-all duration-500" />
        <div className="w-16 h-16 bg-slate-50 text-primary-blue rounded-2xl flex items-center justify-center mb-8 group-hover:bg-primary-blue group-hover:text-white transition-all duration-500 shadow-inner">
            <Icon className="w-8 h-8" />
        </div>
        <h3 className="text-2xl font-black mb-6 font-heading text-primary-blue leading-tight uppercase tracking-tight">{title}</h3>
        <ul className="space-y-4">
            {items.map((item, idx) => (
                <li key={idx} className="flex items-center gap-3 text-slate-600 font-medium text-sm">
                    <CheckCircle2 className="w-4 h-4 text-accent-red shrink-0" />
                    {item}
                </li>
            ))}
        </ul>
    </motion.div>
);

const ProductPreview = ({ title, img }) => (
    <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="relative group overflow-hidden rounded-4xl aspect-square bg-slate-100 shadow-lg border border-slate-200"
    >
        <div className="absolute inset-0 bg-gradient-to-t from-primary-blue via-transparent to-transparent z-10 opacity-60 group-hover:opacity-90 transition-opacity duration-500" />
        <img
            src={img}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
        />
        <div className="absolute bottom-6 left-6 right-6 z-20">
            <h4 className="text-white font-black text-lg font-heading tracking-tight leading-tight uppercase">{title}</h4>
        </div>
    </motion.div>
);

export const Home = () => {
    return (
        <div className="overflow-x-hidden bg-white">
            {/* Hero Section */}
            <section className="relative min-h-[90vh] flex items-center pt-10 pb-32 px-6">
                <Hero3D />
                <div className="max-w-7xl mx-auto w-full">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 1 }}
                        className="max-w-3xl"
                    >
                        <span className="inline-flex items-center gap-2 px-4 py-2 bg-accent-red/10 text-accent-red text-[10px] font-black tracking-[0.3em] uppercase rounded-lg mb-8 border border-accent-red/20 shadow-sm">
                            <div className="w-1.5 h-1.5 bg-accent-red rounded-full animate-pulse" />
                            Fusion Sportswear & Uniforms
                        </span>
                        <h1 className="text-6xl lg:text-8xl font-black font-heading text-primary-blue leading-[0.9] mb-10 tracking-tighter text-balance">
                            Fusion <br />
                            <span className="text-transparent bg-clip-text bg-linear-to-r from-accent-red to-red-600">SportsWear Uniforms</span>
                        </h1>
                        <p className="text-xl text-slate-600 mb-12 leading-relaxed max-w-2xl font-medium border-l-4 border-accent-red pl-6">
                            One stop shop for all schools & corporate needs. We deliver high-performance uniforms and sportswear with industrial precision.
                        </p>
                        <div className="flex flex-wrap gap-6">
                            <Link to="/catalogue" className="px-12 py-5 bg-primary-blue text-white font-black uppercase text-xs tracking-widest rounded-2xl flex items-center gap-3 hover:bg-slate-800 transition-all shadow-2xl shadow-primary-blue/30 active:scale-95 group">
                                Explore Products <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </Link>
                            <Link to="/contact" className="px-12 py-5 border-2 border-slate-200 text-primary-blue font-black uppercase text-xs tracking-widest rounded-2xl hover:bg-slate-50 hover:border-primary-blue transition-all active:scale-95">
                                Contact Us
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Introduction Section */}
            <SectionWrapper className="py-24 px-6 bg-slate-50">
                <div className="max-w-7xl mx-auto">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                        >
                            <h2 className="text-3xl md:text-5xl font-black font-heading text-primary-blue mb-8 tracking-tight uppercase">Who We Are</h2>
                            <p className="text-slate-600 text-lg leading-relaxed font-medium">
                                We are a one-stop destination for high-quality school uniforms, sportswear, and corporate apparel. With complete in-house manufacturing capabilities, we ensure premium quality, customization, and timely delivery for every order.
                            </p>
                        </motion.div>
                        <div className="grid grid-cols-2 gap-6">
                            <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 flex flex-col items-center text-center">
                                <span className="text-4xl font-black text-accent-red mb-2">15+</span>
                                <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Years Excellence</span>
                            </div>
                            <div className="bg-primary-blue p-8 rounded-3xl shadow-xl flex flex-col items-center text-center text-white">
                                <span className="text-4xl font-black mb-2">100%</span>
                                <span className="text-[10px] font-black uppercase tracking-widest text-slate-300">In-house Setup</span>
                            </div>
                        </div>
                    </div>
                </div>
            </SectionWrapper>

            {/* What We Offer */}
            <SectionWrapper className="py-32 px-6">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-24">
                        <h2 className="text-4xl md:text-5xl font-black font-heading text-primary-blue mb-6 tracking-tight uppercase">What We Offer</h2>
                        <div className="w-24 h-2 bg-accent-red mx-auto rounded-full" />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                        <ServiceCard 
                            icon={School}
                            title="For Schools"
                            items={[
                                "School uniforms with logo",
                                "House uniforms",
                                "Sports kits & annual day dresses"
                            ]}
                        />
                        <ServiceCard 
                            icon={Building2}
                            title="For Corporates"
                            items={[
                                "Shirts & trousers with branding",
                                "Worker uniforms",
                                "Promotional T-shirts & caps"
                            ]}
                        />
                        <ServiceCard 
                            icon={Trophy}
                            title="For Sports Clubs"
                            items={[
                                "Jerseys & sports kits",
                                "Track suits",
                                "Custom sublimation designs"
                            ]}
                        />
                    </div>
                </div>
            </SectionWrapper>

            {/* Product Preview Grid */}
            <SectionWrapper className="py-32 px-6 bg-elegant-gray">
                <div className="max-w-7xl mx-auto">
                    <div className="flex justify-between items-end mb-16 px-4">
                        <div>
                            <h2 className="text-4xl md:text-5xl font-black font-heading text-primary-blue mb-4 tracking-tight uppercase">Our Products</h2>
                            <p className="text-slate-500 font-medium">Explore our premium range of industrial-grade apparel</p>
                        </div>
                        <Link to="/catalogue" className="hidden md:flex items-center gap-2 text-accent-red font-black uppercase text-xs tracking-widest hover:gap-4 transition-all">
                            View All <ChevronRight className="w-5 h-5" />
                        </Link>
                    </div>
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                        <ProductPreview title="School Uniforms" img="/images/home/school_uniform.png" />
                        <ProductPreview title="Sports Wear" img="/images/home/sports_wear.png" />
                        <ProductPreview title="Tracksuits & Hoodies" img="/images/home/tracksuit_hoodie.png" />
                        <ProductPreview title="Blazers" img="/images/home/blazer.png" />
                        <ProductPreview title="Accessories" img="/images/home/accessories.png" />
                        <ProductPreview title="Round Neck T-Shirts" img="https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&q=80&w=800" />
                        <ProductPreview title="Shoes" img="https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=800" />
                        <ProductPreview title="Sublimation Prints" img="https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&q=80&w=800" />
                    </div>
                </div>
            </SectionWrapper>

            {/* Why Choose Us & Manufacturing Strength */}
            <SectionWrapper className="py-32 px-6">
                <div className="max-w-7xl mx-auto">
                    <div className="grid lg:grid-cols-2 gap-24">
                        {/* Why Choose Us */}
                        <div>
                            <h2 className="text-4xl font-black font-heading text-primary-blue mb-12 tracking-tight uppercase">Why Choose Us</h2>
                            <div className="space-y-6">
                                {[
                                    "Premium quality fabrics",
                                    "Fully customized designs",
                                    "Advanced stitching & printing",
                                    "Durable and comfortable wear",
                                    "Timely delivery"
                                ].map((item, i) => (
                                    <motion.div 
                                        key={i}
                                        initial={{ opacity: 0, x: -20 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: i * 0.1 }}
                                        className="flex items-center gap-4 bg-slate-50 p-6 rounded-2xl border border-slate-100 hover:border-accent-red/20 transition-all group"
                                    >
                                        <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm group-hover:bg-accent-red group-hover:text-white transition-all">
                                            <Zap className="w-5 h-5" />
                                        </div>
                                        <span className="font-bold text-primary-blue uppercase text-xs tracking-widest">{item}</span>
                                    </motion.div>
                                ))}
                            </div>
                        </div>

                        {/* Manufacturing Strength */}
                        <div className="bg-primary-blue rounded-[3rem] p-12 md:p-16 text-white relative overflow-hidden shadow-2xl">
                            <div className="absolute top-0 right-0 w-64 h-64 bg-accent-red/10 rounded-full blur-[100px] -mr-32 -mt-32" />
                            <h2 className="text-3xl font-black font-heading mb-12 tracking-tight uppercase relative z-10">Manufacturing Strength</h2>
                            <p className="text-slate-400 mb-10 font-medium relative z-10">We operate with a complete in-house setup including:</p>
                            <div className="grid grid-cols-2 gap-8 relative z-10">
                                {[
                                    { icon: Scissors, label: "Stitching Unit" },
                                    { icon: Printer, label: "Printing Unit" },
                                    { icon: Factory, label: "Embroidery Unit" },
                                    { icon: Store, label: "Dedicated Showroom" }
                                ].map((unit, i) => (
                                    <div key={i} className="flex flex-col gap-4 group">
                                        <div className="w-14 h-14 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center group-hover:bg-accent-red group-hover:border-accent-red transition-all duration-500">
                                            <unit.icon className="w-7 h-7" />
                                        </div>
                                        <span className="font-black uppercase text-[10px] tracking-widest text-slate-300">{unit.label}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </SectionWrapper>

            {/* CTA Section */}
            <SectionWrapper className="py-24 px-6">
                <div className="max-w-7xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.98 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="bg-accent-red rounded-[4rem] p-16 md:p-24 text-center relative overflow-hidden shadow-2xl"
                    >
                        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10" />
                        <div className="relative z-10">
                            <h2 className="text-3xl md:text-5xl font-black font-heading text-white mb-8 tracking-tight leading-tight uppercase">
                                Looking for customized uniforms <br className="hidden md:block" /> or bulk orders?
                            </h2>
                            <p className="text-white/80 text-xl font-medium mb-12">Get in touch with us today!</p>
                            <Link to="/contact" className="inline-flex items-center gap-3 px-16 py-6 bg-white text-primary-blue font-black uppercase text-xs tracking-[0.2em] rounded-3xl hover:bg-primary-blue hover:text-white transition-all shadow-2xl active:scale-95 group">
                                <MessageSquare className="w-5 h-5 group-hover:rotate-12 transition-transform" /> Contact Us Now
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </SectionWrapper>
        </div>
    );
};
