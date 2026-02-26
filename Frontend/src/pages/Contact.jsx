import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Clock, MessageSquare, Send, Globe } from 'lucide-react';
import { SectionWrapper } from '../components/SectionWrapper';

const ContactInfo = ({ icon: Icon, title, content, subContent }) => (
    <div className="flex gap-6 p-6 rounded-2xl bg-white border border-gray-100 hover:shadow-md transition-shadow group">
        <div className="w-12 h-12 bg-coffee-pale rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-coffee group-hover:text-white transition-colors duration-300">
            <Icon className="w-6 h-6 text-coffee group-hover:text-white" />
        </div>
        <div>
            <h4 className="font-bold text-coffee-dark mb-1 font-heading">{title}</h4>
            <p className="text-gray-600 text-sm mb-1">{content}</p>
            {subContent && <p className="text-gray-400 text-xs">{subContent}</p>}
        </div>
    </div>
);

export const Contact = () => {
    return (
        <div className="pt-32 pb-24 px-6 bg-white min-h-screen">
            <div className="max-w-7xl mx-auto">
                <div className="grid lg:grid-cols-2 gap-20 items-start">
                    {/* Left Side: Info */}
                    <div>
                        <h1 className="text-4xl md:text-5xl font-bold font-heading text-coffee-dark mb-6">Let's Discuss Your <br />Bulk Requirements</h1>
                        <p className="text-gray-600 text-lg mb-12">
                            From design consultation to doorstep delivery, our institutional garmenting experts are here to assist you at every step.
                        </p>

                        <div className="space-y-6">
                            <ContactInfo
                                icon={MapPin}
                                title="Manufacturing HQ"
                                content="Plot No. 45-B, Industrial Estate, Bannerghatta Road, Bangalore - 560076"
                                subContent="Unit 1: Garmenting | Unit 2: Printing & Embroidery"
                            />
                            <ContactInfo
                                icon={Mail}
                                title="Business Enquiries"
                                content="sales@fusionsportswear.com"
                                subContent="Expect a response within 4 working hours."
                            />
                            <ContactInfo
                                icon={Phone}
                                title="Phone & WhatsApp"
                                content="+91 80 4455 6677 / +91 98765 43210"
                                subContent="Mon - Sat: 9:00 AM to 7:00 PM"
                            />
                            <ContactInfo
                                icon={Globe}
                                title="Global Distribution"
                                content="Exports to 12+ countries worldwide."
                            />
                        </div>

                        <div className="mt-12 p-8 bg-sky-blue-light rounded-3xl border border-sky-blue/20">
                            <h5 className="font-bold text-coffee-dark mb-2 flex items-center gap-2">
                                <MessageSquare className="w-5 h-5" /> Registered Vendor?
                            </h5>
                            <p className="text-gray-600 text-sm mb-4">Are you looking to supply raw materials or join our logistics network?</p>
                            <button className="text-coffee font-bold text-sm hover:underline">Apply for Vendor Registration →</button>
                        </div>
                    </div>

                    {/* Right Side: Form */}
                    <div className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-2xl border border-gray-50 relative">
                        <div className="absolute top-0 right-10 w-20 h-2 bg-coffee rounded-b-full" />
                        <h3 className="text-2xl font-bold font-heading text-coffee-dark mb-2">Request a Formal Quote</h3>
                        <p className="text-gray-400 text-sm mb-8">Fields marked with * are mandatory for B2B processing.</p>

                        <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-gray-500 uppercase tracking-wider ml-1">Contact Name *</label>
                                    <input type="text" className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-coffee/20 outline-none transition-all" placeholder="John Doe" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-gray-500 uppercase tracking-wider ml-1">Work Email *</label>
                                    <input type="email" className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-coffee/20 outline-none transition-all" placeholder="name@company.com" />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-gray-500 uppercase tracking-wider ml-1">Institution/Company *</label>
                                    <input type="text" className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-coffee/20 outline-none transition-all" placeholder="Organization Name" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-gray-500 uppercase tracking-wider ml-1">Estimated Quantity *</label>
                                    <select className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-coffee/20 outline-none transition-all">
                                        <option>50 - 200 Units</option>
                                        <option>200 - 1000 Units</option>
                                        <option>1000+ Units (Enterprise)</option>
                                    </select>
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-bold text-gray-500 uppercase tracking-wider ml-1">Primary Requirement</label>
                                <div className="flex flex-wrap gap-2 pt-2">
                                    {['Custom Sportswear', 'School Uniforms', 'Corporate Merch', 'Medical Scrubs'].map(tag => (
                                        <button key={tag} type="button" className="px-4 py-1.5 rounded-full border border-gray-200 text-xs font-medium text-gray-600 hover:bg-coffee hover:text-white transition-colors">{tag}</button>
                                    ))}
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-bold text-gray-500 uppercase tracking-wider ml-1">Message / Specifications</label>
                                <textarea rows="4" className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-coffee/20 outline-none transition-all" placeholder="Please describe fabric preferences, sizes, and timeline..."></textarea>
                            </div>

                            <button className="w-full py-4 bg-coffee text-white font-bold rounded-xl shadow-lg hover:bg-coffee-dark hover:-translate-y-1 transition-all flex items-center justify-center gap-3">
                                Submit Request <Send className="w-5 h-5" />
                            </button>
                        </form>
                    </div>
                </div>

                {/* Map Placeholder */}
                <div className="mt-24 h-[400px] bg-gray-100 rounded-[3rem] overflow-hidden relative border border-gray-200">
                    <div className="absolute inset-0 flex items-center justify-center bg-coffee-pale/50">
                        <div className="text-center">
                            <MapPin className="w-12 h-12 text-coffee mx-auto mb-4 opacity-50" />
                            <p className="text-coffee font-bold font-heading">Interactive Location View</p>
                            <p className="text-gray-500 text-sm">Industrial Estate Phase II, Bangalore</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
