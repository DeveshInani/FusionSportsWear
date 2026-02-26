import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Facebook, Instagram, Twitter, Linkedin, Mail, Phone, MapPin } from 'lucide-react';

export const Footer = () => {
    return (
        <footer className="bg-coffee-dark text-white pt-20 pb-10 px-6">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                    {/* Company Identity */}
                    <div className="space-y-6">
                        <Link to="/" className="flex items-center gap-2">
                            <div className="w-10 h-10 bg-coffee-light rounded-lg flex items-center justify-center">
                                <ShoppingBag className="text-coffee-dark w-6 h-6" />
                            </div>
                            <div>
                                <span className="text-xl font-bold font-heading tracking-tight text-white">
                                    FUSION
                                </span>
                                <span className="text-xs block font-medium tracking-widest -mt-1 text-sky-blue">
                                    SPORTS WEAR
                                </span>
                            </div>
                        </Link>
                        <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
                            Fusion Sports Wear Pvt Ltd is a leading B2B manufacturing partner specializing in high-performance sportswear and institutional uniforms.
                        </p>
                        <div className="flex gap-4">
                            <a href="#" className="p-2 bg-coffee rounded-full hover:bg-sky-blue transition-colors duration-300">
                                <Facebook className="w-4 h-4" />
                            </a>
                            <a href="#" className="p-2 bg-coffee rounded-full hover:bg-sky-blue transition-colors duration-300">
                                <Instagram className="w-4 h-4" />
                            </a>
                            <a href="#" className="p-2 bg-coffee rounded-full hover:bg-sky-blue transition-colors duration-300">
                                <Linkedin className="w-4 h-4" />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-lg font-bold mb-6 font-heading">Quick Links</h4>
                        <ul className="space-y-4">
                            {['Home', 'About Us', 'Product Catalogue', 'Manufacturing', 'Printing Tech', 'Infrastructure'].map((link) => (
                                <li key={link}>
                                    <Link
                                        to={`/${link.toLowerCase().replace(' ', '-')}`}
                                        className="text-gray-400 hover:text-sky-blue transition-colors duration-200 text-sm"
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
                                    <Link to="/catalogue" className="text-gray-400 hover:text-sky-blue transition-colors duration-200 text-sm">
                                        {product}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div className="space-y-6">
                        <h4 className="text-lg font-bold font-heading">Get in Touch</h4>
                        <div className="space-y-4">
                            <div className="flex items-start gap-4">
                                <MapPin className="text-sky-blue w-5 h-5 flex-shrink-0" />
                                <p className="text-gray-400 text-sm">
                                    123 Manufacturing Zone, Industrial Area Phase II, <br />
                                    Bangalore, Karnataka - 560001
                                </p>
                            </div>
                            <div className="flex items-center gap-4">
                                <Phone className="text-sky-blue w-5 h-5 flex-shrink-0" />
                                <p className="text-gray-400 text-sm">+91 98765 43210</p>
                            </div>
                            <div className="flex items-center gap-4">
                                <Mail className="text-sky-blue w-5 h-5 flex-shrink-0" />
                                <p className="text-gray-400 text-sm">info@fusionsportswear.com</p>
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
