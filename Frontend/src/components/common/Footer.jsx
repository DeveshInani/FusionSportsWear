import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Facebook, Instagram, Twitter, Linkedin, Mail, Phone, MapPin, ArrowRight } from 'lucide-react';
import logo from '@/assets/logo.png';

export const Footer = () => {
    return (
        <footer className="bg-slate-900 text-white pt-24 pb-12 px-6 relative overflow-hidden">
            {/* Background Decorative Element */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-primary-blue/10 blur-[120px] rounded-full -mr-48 -mt-48" />
            
            <div className="max-w-7xl mx-auto relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
                    {/* Brand & Mission */}
                    <div className="space-y-8">
                        <Link to="/" className="flex items-center gap-3">
                            <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-lg shadow-white/5 overflow-hidden border border-white/10">
                                <img src={logo} alt="Fusion Sports Wear" className="w-full h-full object-cover" />
                            </div>
                            <div>
                                <span className="text-2xl font-black font-heading tracking-tighter text-white uppercase">
                                    FUSION
                                </span>
                                <span className="text-[10px] block font-black tracking-[0.3em] -mt-1 text-accent-red uppercase">
                                    SPORTS WEAR
                                </span>
                            </div>
                        </Link>
                        <p className="text-slate-400 text-sm leading-relaxed max-w-xs font-medium">
                            Fusion Sports Wear Pvt Ltd is a leading B2B manufacturing partner specializing in high-performance sportswear and institutional uniforms.
                        </p>
                        <div className="flex gap-4 pt-4">
                            {[Facebook, Instagram, Linkedin].map((Icon, i) => (
                                <a key={i} href="#" className="w-10 h-10 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center hover:bg-primary-blue hover:border-primary-blue transition-all duration-500 group">
                                    <Icon className="w-4 h-4 text-slate-400 group-hover:text-white transition-colors" />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Quick Access */}
                    <div>
                        <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-primary-blue mb-10">Quick Links</h4>
                        <ul className="space-y-4">
                            {['Home', 'About Us', 'Product Catalogue', 'Our Process'].map((link) => (
                                <li key={link}>
                                    <Link
                                        to={`/${link.toLowerCase().replace(' ', '-')}`}
                                        className="text-slate-300 hover:text-white transition-all duration-300 text-sm font-bold flex items-center gap-2 group"
                                    >
                                        <ArrowRight className="w-3.5 h-3.5 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all text-primary-blue" />
                                        {link}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Product Range */}
                    <div>
                        <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-primary-blue mb-10">Our Range</h4>
                        <ul className="space-y-4">
                            {['T-Shirts', 'Corporate Uniforms', 'School Uniforms', 'Hospital Scrubs', 'Jerseys', 'Tracksuits'].map((product) => (
                                <li key={product}>
                                    <Link to="/catalogue" className="text-slate-300 hover:text-white transition-all duration-300 text-sm font-bold flex items-center gap-2 group">
                                        <ArrowRight className="w-3.5 h-3.5 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all text-primary-blue" />
                                        {product}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div className="space-y-10">
                        <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-primary-blue">Get in Touch</h4>
                        <div className="space-y-8">
                            <div className="flex items-start gap-4 group">
                                <div className="p-3 bg-white/5 border border-white/10 rounded-xl group-hover:bg-primary-blue/10 group-hover:border-primary-blue/30 transition-all">
                                    <MapPin className="text-primary-blue w-5 h-5 flex-shrink-0" />
                                </div>
                                <p className="text-slate-300 text-sm font-bold leading-relaxed">
                                    4-1-15/2&3, M.A. Estate, Opp. Eden Garden Function Hall, <br />
                                    Hyderabad, Telangana – 500001
                                </p>
                            </div>
                            <div className="flex items-center gap-4 group">
                                <div className="p-3 bg-white/5 border border-white/10 rounded-xl group-hover:bg-primary-blue/10 group-hover:border-primary-blue/30 transition-all">
                                    <Phone className="text-primary-blue w-5 h-5 flex-shrink-0" />
                                </div>
                                <p className="text-white text-sm font-black tracking-tight uppercase tracking-widest leading-none">
                                    040-24766060 / <br />+91 9849032961
                                </p>
                            </div>
                            <div className="flex items-center gap-4 group">
                                <div className="p-3 bg-white/5 border border-white/10 rounded-xl group-hover:bg-primary-blue/10 group-hover:border-primary-blue/30 transition-all">
                                    <Mail className="text-primary-blue w-5 h-5 flex-shrink-0" />
                                </div>
                                <p className="text-white text-sm font-black border-b border-primary-blue/30 pb-1">
                                    fusionsports99@gmail.com
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Legal & System Foot */}
                <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
                    <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest">
                        © {new Date().getFullYear()} Fusion Sports Wear Pvt Ltd | All Rights Reserved
                    </p>
                    <div className="flex gap-10">
                        {['Privacy Policy', 'Terms of Service'].map(text => (
                            <Link key={text} to="#" className="text-slate-500 hover:text-primary-blue text-[10px] font-black uppercase tracking-widest transition-all">
                                {text}
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
};
