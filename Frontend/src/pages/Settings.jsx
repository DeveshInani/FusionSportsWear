import React from 'react';
import { SectionWrapper } from '@/components/common/SectionWrapper';
import { Settings as SettingsIcon, User, Bell, Shield, CreditCard } from 'lucide-react';

export const Settings = () => {
    return (
        <div className="pt-32 pb-24 px-6 bg-gray-50 min-h-screen">
            <div className="max-w-4xl mx-auto">
                <SectionWrapper className="mb-8">
                    <h1 className="text-4xl font-black font-heading text-primary-blue mb-2 flex items-center gap-4 tracking-tighter">
                        <SettingsIcon className="w-8 h-8 text-accent-red" /> Account Settings
                    </h1>
                    <p className="text-slate-500 font-medium">Manage your profile, notifications, and security preferences.</p>
                </SectionWrapper>

                <div className="grid md:grid-cols-4 gap-8">
                    <div className="space-y-2">
                        {[
                            { icon: User, label: 'Profile' },
                            { icon: Bell, label: 'Notifications' },
                            { icon: Shield, label: 'Security' },
                            { icon: CreditCard, label: 'Billing' },
                        ].map((item, i) => (
                            <button
                                key={i}
                                className={`w-full flex items-center justify-between px-6 py-4 rounded-2xl text-xs font-black uppercase tracking-widest transition-all shadow-sm ${i === 0 ? 'bg-primary-blue text-white shadow-primary-blue/20' : 'bg-white border border-gray-100 text-slate-400 hover:bg-slate-50'
                                    }`}
                            >
                                <span className="flex items-center gap-3">
                                    <item.icon className="w-4 h-4" />
                                    {item.label}
                                </span>
                                {i === 0 && <div className="w-1.5 h-1.5 bg-accent-red rounded-full" />}
                            </button>
                        ))}
                    </div>

                    <div className="md:col-span-3 space-y-6">
                        <div className="bg-white p-10 rounded-[2.5rem] border border-gray-100 shadow-xl shadow-gray-200/20">
                            <h3 className="text-2xl font-black text-primary-blue mb-8 font-heading tracking-tight uppercase text-sm">Personal Information</h3>
                            <div className="grid gap-6">
                                <div className="grid md:grid-cols-2 gap-4">
                                    <div className="space-y-3">
                                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] block ml-1">Full Name</label>
                                        <input type="text" className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-4 focus:ring-primary-blue/5 transition-all font-medium placeholder:text-slate-300" placeholder="John Doe" />
                                    </div>
                                    <div className="space-y-3">
                                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] block ml-1">Email Address</label>
                                        <input type="email" className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-4 focus:ring-primary-blue/5 transition-all font-medium placeholder:text-slate-300" placeholder="john@example.com" />
                                    </div>
                                </div>
                                <div className="space-y-3">
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] block ml-1">Bio</label>
                                    <textarea className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-4 focus:ring-primary-blue/5 transition-all font-medium placeholder:text-slate-300 h-32" placeholder="Tell us about yourself..."></textarea>
                                </div>
                                <button className="w-fit px-12 py-4 bg-primary-blue text-white font-black uppercase tracking-widest text-xs rounded-2xl hover:bg-accent-red hover:-translate-y-1 transition-all shadow-xl shadow-primary-blue/20">
                                    Save Changes
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
