import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Facebook, Instagram, Twitter, Linkedin, Mail, Phone, MapPin } from 'lucide-react';

export const Footer = () => {
    return (
        <footer className="bg-primary-blue text-white pt-24 pb-12 px-6 border-t border-white/5">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                    {/* Company Identity */}
                    <div className="space-y-6">
                        <Link to="/" className="flex items-center gap-3">
                            <div className="w-11 h-11 bg-accent-red rounded-xl flex items-center justify-center shadow-lg shadow-accent-red/20">
                                <ShoppingBag className="text-white w-6 h-6" />
                            </div>
                            <div>
                                <span className="text-2xl font-black font-heading tracking-tighter text-white">
                                    FUSION
                                </span>
                                <span className="text-[10px] block font-bold tracking-[0.3em] -mt-1 text-accent-red">
                                    SPORTS WEAR
                                </span>
                            </div>
                        </Link>
                        <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
                            Fusion Sports Wear Pvt Ltd is a leading B2B manufacturing partner specializing in high-performance sportswear and institutional uniforms.
                        </p>
                        <div className="flex gap-4">
                            <a href="#" className="p-2.5 bg-white/5 rounded-xl hover:bg-accent-red transition-all duration-300 border border-white/10">
                                <Facebook className="w-4 h-4" />
                            </a>
                            <a href="#" className="p-2.5 bg-white/5 rounded-xl hover:bg-accent-red transition-all duration-300 border border-white/10">
                                <Instagram className="w-4 h-4" />
                            </a>
                            <a href="#" className="p-2.5 bg-white/5 rounded-xl hover:bg-accent-red transition-all duration-300 border border-white/10">
                                <Linkedin className="w-4 h-4" />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-lg font-bold mb-6 font-heading">Quick Links</h4>
                        <ul className="space-y-4">
                            {['Home', 'About Us', 'Product Catalogue', 'Our Process'].map((link) => (
                                <li key={link}>
                                    <Link
                                        to={`/${link.toLowerCase().replace(' ', '-')}`}
                                        className="text-slate-400 hover:text-accent-red transition-colors duration-200 text-sm font-medium"
                                    >
                                        {link}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Products */}
                    <div>
                        <h4 className="text-lg font-bold mb-6 font-heading">Our Range</h4>
                        <ul className="space-y-4">
                            {['T-Shirts', 'Corporate Uniforms', 'School Uniforms', 'Hospital Scrubs', 'Jerseys', 'Tracksuits'].map((product) => (
                                <li key={product}>
                                    <Link to="/catalogue" className="text-slate-400 hover:text-accent-red transition-colors duration-200 text-sm font-medium">
                                        {product}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div className="space-y-6">
                        <h4 className="text-lg font-bold font-heading">Get in Touch</h4>
                        <div className="space-y-5">
                            <div className="flex items-start gap-4">
                                <MapPin className="text-accent-red w-5 h-5 flex-shrink-0" />
                                <p className="text-slate-400 text-sm leading-relaxed">
                                    4-1-15/2&3, M.A. Estate, Opp. Eden Garden Function Hall, <br />
                                    Hyderabad, Telangana – 500001
                                </p>
                            </div>
                            <div className="flex items-center gap-4">
                                <Phone className="text-accent-red w-5 h-5 flex-shrink-0" />
                                <p className="text-slate-400 text-sm font-medium">040-24766060 / +91 9849032961</p>
                            </div>
                            <div className="flex items-center gap-4">
                                <Mail className="text-accent-red w-5 h-5 flex-shrink-0" />
                                <p className="text-slate-400 text-sm font-medium">fusionsports99@gmail.com</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-gray-500 text-xs">
                        © {new Date().getFullYear()} Fusion Sports Wear Pvt Ltd. All rights reserved.
                    </p>
                    <div className="flex gap-6">
                        <Link to="/privacy" className="text-gray-500 hover:text-gray-300 text-xs transition-colors">Privacy Policy</Link>
                        <Link to="/terms" className="text-gray-500 hover:text-gray-300 text-xs transition-colors">Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
};
