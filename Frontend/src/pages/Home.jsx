import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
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
    MessageSquare,
    ArrowUpRight,
    Globe,
    Activity,
    Star,
    Mail,
    Target
} from 'lucide-react';
import { SectionWrapper } from '@/components/common/SectionWrapper';
import { Link } from 'react-router-dom';
import { cn } from '@/utils/cn';

// --- Move Testimonials/Clients Data Above ---
const testimonials = [
    { name: "Arjun Mehta", role: "Principal, Riverside International", content: "The quality of Fusion's school uniforms is outstanding. They have become our exclusive manufacturing partner.", rating: 5 },
    { name: "Sarah Williams", role: "HR Director, TechLogix", content: "Professional corporate wear that actually fits our brand. The in-house execution is visible in every stitch.", rating: 5 },
    { name: "Coach Rajesh", role: "Kerala Sports Academy", content: "Best performance jerseys we've ever used. The fabric technology really helps our athletes stay cool.", rating: 5 },
    { name: "David Chen", role: "Operations Manager, Global Logistics", content: "Reliable production timelines and consistent quality. Fusion is our go-to for all institutional gear.", rating: 5 },
    { name: "Priya Sharma", role: "Founder, Zenith Fitness", content: "Stunning custom designs and excellent durability. Our members love the new team hoodies!", rating: 5 }
];

const clients = [
    "Riverside Int. School", "TechLogix Global", "Kerala Sports Academy", "Zenith Fitness", 
    "Heritage Public School", "Modern Infotech", "Apex Manufacturing", "St. Jude's College",
    "Blue Horizon Club", "National Sports Council"
];

const InfiniteMarquee = ({ items, speed = 30, direction = 'left', children }) => {
    return (
        <div className="flex overflow-hidden group py-10 select-none">
            <motion.div
                animate={{
                    x: direction === 'left' ? [0, -1035] : [-1035, 0]
                }}
                transition={{
                    duration: speed,
                    repeat: Infinity,
                    ease: "linear",
                }}
                className="flex flex-nowrap gap-8"
            >
                {items.map((item, i) => (
                    <div key={i}>{children(item)}</div>
                ))}
                {items.map((item, i) => (
                    <div key={`dup-${i}`}>{children(item)}</div>
                ))}
            </motion.div>
        </div>
    );
};

const FeatureCard = ({ icon: Icon, title, description, delay = 0 }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay }}
        viewport={{ once: true }}
        className="group p-10 rounded-[3rem] bg-white border border-slate-100 hover:shadow-[0_20px_60px_rgba(14,165,233,0.1)] hover:border-primary-blue/20 transition-all duration-500 relative overflow-hidden"
    >
        <div className="absolute top-0 right-0 w-32 h-32 bg-primary-blue/5 rounded-full -mr-16 -mt-16 group-hover:scale-110 transition-transform duration-700" />
        <div className="w-16 h-16 bg-slate-50 text-primary-blue rounded-2xl flex items-center justify-center mb-8 shadow-inner group-hover:bg-primary-blue group-hover:text-white transition-all duration-500">
            <Icon className="w-8 h-8" />
        </div>
        <h3 className="text-xl font-black text-slate-900 mb-4 tracking-tighter uppercase">{title}</h3>
        <p className="text-slate-500 text-sm font-medium leading-relaxed">{description}</p>
    </motion.div>
);

const ProductPeek = ({ title, category, img, delay = 0 }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay }}
        viewport={{ once: true }}
        className="relative group rounded-[2.5rem] overflow-hidden aspect-[4/5] bg-slate-100 border border-slate-200"
    >
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/20 to-transparent z-10 opacity-60 group-hover:opacity-80 transition-opacity duration-700" />
        <img src={img} alt={title} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
        <div className="absolute bottom-10 left-10 right-10 z-20 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
            <p className="text-primary-blue text-[9px] font-black uppercase tracking-[0.3em] mb-2">{category}</p>
            <h4 className="text-white text-2xl font-black tracking-tighter uppercase leading-none">{title}</h4>
            <div className="mt-6 flex items-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                <span className="w-8 h-0.5 bg-accent-red rounded-full" />
                <span className="text-white text-[9px] font-black uppercase tracking-widest">View Details</span>
            </div>
        </div>
    </motion.div>
);

export const Home = () => {
    const { scrollYProgress } = useScroll();
    const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
    const scale = useTransform(scrollYProgress, [0, 0.2], [1, 0.95]);

    return (
        <div className="bg-white selection:bg-primary-blue/10">
            {/* Hero Section */}
            <section className="relative min-h-screen flex items-center pt-32 pb-24 px-6 overflow-hidden">
                <div className="absolute inset-0 bg-slate-50/50 pointer-events-none" />
                <div className="absolute top-0 right-0 w-[50%] h-full bg-primary-blue/5 blur-[120px] rounded-full -mr-[20%]" />
                
                <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-20 items-center relative z-10">
                    <motion.div style={{ opacity, scale }} className="text-center lg:text-left">
                        
                        <h1 className="text-7xl lg:text-9xl font-black text-slate-900 leading-[0.85] mb-12 tracking-tighter uppercase">
                            Fusion <span className="text-primary-blue">Sports</span><br />
                            Wear.
                        </h1>
                        
                        <p className="text-xl text-slate-500 mb-16 max-w-xl font-medium leading-relaxed border-l-4 border-primary-blue pl-8 text-left">
                            High-quality uniforms and sportswear for businesses, schools, and institutions. Fusion provides reliable manufacturing with professional in-house execution.
                        </p>
                        
                        <div className="flex flex-wrap justify-center lg:justify-start gap-8">
                            <Link to="/what-we-serve" className="px-14 py-6 bg-primary-blue text-white font-black uppercase text-[10px] tracking-[0.3em] rounded-2xl flex items-center gap-4 hover:bg-slate-900 transition-all shadow-2xl shadow-primary-blue/20 active:scale-95 group">
                                Explore Services <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                            </Link>
                            <Link to="/contact" className="px-14 py-6 border-2 border-slate-100 text-slate-900 font-black uppercase text-[10px] tracking-[0.3em] rounded-2xl hover:border-primary-blue hover:text-primary-blue transition-all active:scale-95">
                                Get In Touch
                            </Link>
                        </div>
                    </motion.div>

                    <motion.div 
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 1.2, delay: 0.2 }}
                        className="relative hidden lg:block"
                    >
                        <div className="relative z-10 rounded-[4rem] overflow-hidden shadow-2xl border border-white/50">
                            <img src="https://images.unsplash.com/photo-1556906781-9a412961c28c?auto=format&fit=crop&q=80&w=1200" alt="Production Facility" className="w-full aspect-square object-cover" />
                            <div className="absolute inset-0 bg-gradient-to-tr from-primary-blue/40 to-transparent" />
                        </div>
                        {/* Status Float */}
                        <div className="absolute -bottom-10 -left-10 bg-white p-10 rounded-[3rem] shadow-2xl border border-slate-50 z-20">
                            <p className="text-[10px] font-black uppercase tracking-widest text-primary-blue mb-4">Company Stats</p>
                            <div className="flex gap-10">
                                <div>
                                    <p className="text-3xl font-black text-slate-900">100%</p>
                                    <p className="text-[9px] font-black text-slate-400 uppercase tracking-tighter">In-House Production</p>
                                </div>
                                <div className="w-px bg-slate-100" />
                                <div>
                                    <p className="text-3xl font-black text-accent-red">15+</p>
                                    <p className="text-[9px] font-black text-slate-400 uppercase tracking-tighter">Years Experience</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Core Capability Section */}
            <SectionWrapper className="py-40 bg-slate-50/50">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid lg:grid-cols-3 gap-12">
                        <FeatureCard 
                            icon={School}
                            title="School Uniforms"
                            description="High-quality uniforms for schools and colleges. Consistent excellence and durable fabrics for everyday wear."
                            delay={0.1}
                        />
                        <FeatureCard 
                            icon={Building2}
                            title="Corporate Wear"
                            description="Professional workwear and corporate branding solutions. Scalable uniform choices for your business."
                            delay={0.2}
                        />
                        <FeatureCard 
                            icon={Trophy}
                            title="Sports & Athletics"
                            description="Performance sportswear with moisture-wicking technology and high-quality customized designs."
                            delay={0.3}
                        />
                    </div>
                </div>
            </SectionWrapper>

            {/* Manufacturing Section */}
            <SectionWrapper className="py-40 bg-white relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(14,165,233,0.05),transparent)]" />
                <div className="max-w-7xl mx-auto px-6 relative z-10">
                    <div className="grid lg:grid-cols-2 gap-32 items-center">
                        <div>
                            <h2 className="text-5xl lg:text-7xl font-black text-slate-900 mb-10 tracking-tighter uppercase leading-[0.9]">
                                Fully <br />
                                <span className="text-primary-blue">In-House</span><br />
                                Infrastructure
                            </h2>
                            <p className="text-slate-500 text-lg mb-16 leading-relaxed max-w-lg">
                                We ensure fast delivery and consistent quality by handling everything from design to production in-house at our specialized facilities.
                            </p>
                            <div className="grid grid-cols-2 gap-10">
                                {[
                                    { icon: Scissors, label: "Stitching Unit", sub: "Unit 01" },
                                    { icon: Printer, label: "Printing Unit", sub: "Unit 02" },
                                    { icon: Factory, label: "Embroidery Unit", sub: "Unit 03" },
                                    { icon: Store, label: "Our Showroom", sub: "Unit 04" }
                                ].map((node, i) => (
                                    <div key={i} className="group text-center">
                                        <div className="w-16 h-16 bg-slate-50 border border-slate-200 rounded-[1.5rem] flex items-center justify-center mb-6 group-hover:bg-primary-blue transition-all duration-500 mx-auto">
                                            <node.icon className="w-8 h-8 text-slate-900 group-hover:text-white transition-colors duration-500" />
                                        </div>
                                        <p className="text-slate-900 font-black uppercase text-[10px] tracking-[0.2em]">{node.label}</p>
                                        <p className="text-primary-blue text-[9px] font-black uppercase tracking-widest mt-1">{node.sub}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                        
                        <div className="relative">
                            <div className="absolute -inset-10 bg-primary-blue/10 blur-[100px] rounded-full" />
                            <div className="flex flex-col gap-6 relative z-10">
                                <motion.div 
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    className="bg-slate-50 backdrop-blur-3xl border border-slate-200 p-10 rounded-[3rem] text-center"
                                >
                                    <p className="text-5xl font-black text-slate-900 mb-2 tracking-tighter">100%</p>
                                    <p className="text-[9px] font-black text-primary-blue uppercase tracking-widest">In-House Setup</p>
                                </motion.div>
                                <motion.div 
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: 0.2 }}
                                    className="bg-accent-red/5 backdrop-blur-3xl border border-slate-200 p-10 rounded-[3rem] text-center"
                                >
                                    <p className="text-5xl font-black text-slate-900 mb-2 tracking-tighter">Support</p>
                                    <p className="text-[9px] font-black text-accent-red uppercase tracking-widest">Always Available</p>
                                </motion.div>
                            </div>
                        </div>
                    </div>
                </div>
            </SectionWrapper>

            {/* Testimonials */}
            <div className="py-20 bg-slate-50 border-y border-slate-100 overflow-hidden">
                <InfiniteMarquee items={testimonials} speed={40}>
                    {(item) => (
                        <div className="w-[400px] bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-sm flex flex-col">
                            <div className="flex gap-1 mb-6">
                                {[...Array(item.rating)].map((_, i) => (
                                    <Star key={i} className="w-4 h-4 fill-primary-blue text-primary-blue" />
                                ))}
                            </div>
                            <p className="text-slate-600 font-medium mb-8 leading-relaxed italic text-lg italic font-serif">
                                "{item.content}"
                            </p>
                            <div>
                                <h4 className="text-slate-900 font-black uppercase tracking-tight">{item.name}</h4>
                                <p className="text-primary-blue text-[10px] font-black uppercase tracking-widest mt-1">{item.role}</p>
                            </div>
                        </div>
                    )}
                </InfiniteMarquee>
            </div>

            {/* Clients */}
            <div className="py-20 bg-white">
                <InfiniteMarquee items={clients} speed={25} direction="right">
                    {(client) => (
                        <div className="px-12 py-6 bg-slate-50 border border-slate-100 rounded-2xl flex items-center justify-center group hover:border-primary-blue/30 transition-all">
                            <span className="text-xl font-black text-slate-300 group-hover:text-primary-blue transition-colors uppercase tracking-tighter italic">
                                {client}
                            </span>
                        </div>
                    )}
                </InfiniteMarquee>
            </div>

            {/* CTA Section */}
            <SectionWrapper className="py-40 px-6">
                <div className="max-w-7xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="bg-primary-blue rounded-[5rem] p-20 md:p-32 text-center relative overflow-hidden shadow-[0_40px_100px_rgba(14,165,233,0.3)] bg-[url('https://images.unsplash.com/photo-1541746972996-4e0b0f43e02a?auto=format&fit=crop&q=80&w=2000')] bg-cover bg-center"
                    >
                        <div className="absolute inset-0 bg-primary-blue/90" />
                        <div className="relative z-10 max-w-3xl mx-auto">
                            <h2 className="text-5xl md:text-7xl font-black text-white mb-10 tracking-tighter leading-none uppercase">
                                Start Your <br />
                                Order Today
                            </h2>
                            <p className="text-white/80 text-lg font-medium mb-16">Get in touch with our team to discuss customized uniform and sportswear solutions for your organization.</p>
                            <Link to="/contact" className="inline-flex items-center gap-4 px-20 py-8 bg-white text-primary-blue font-black uppercase text-[11px] tracking-[0.4em] rounded-[2rem] hover:bg-slate-900 hover:text-white transition-all shadow-2xl active:scale-95 group">
                                <MessageSquare className="w-6 h-6 group-hover:rotate-12 transition-transform" /> Contact Us
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </SectionWrapper>
        </div>
    );
};
