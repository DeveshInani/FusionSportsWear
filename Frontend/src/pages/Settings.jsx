import React, { useState, useEffect } from 'react';
import { SectionWrapper } from '@/components/common/SectionWrapper';
import { Settings as SettingsIcon, User, Bell, Shield, CreditCard, Save, AlertCircle, CheckCircle } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import api from '@/services/api';

export const Settings = () => {
    const { user, setUser } = useAuth();
    const [activeTab, setActiveTab] = useState('profile');
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        address: '',
        password: '',
        confirmPassword: ''
    });
    const [status, setStatus] = useState('idle');
    const [errorMsg, setErrorMsg] = useState('');
    const [successMsg, setSuccessMsg] = useState('');

    useEffect(() => {
        if (user) {
            setFormData({
                name: user.name || '',
                email: user.email || '',
                phone: user.phone || '',
                address: user.address || '',
                password: '',
                confirmPassword: ''
            });
        }
    }, [user]);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('submitting');
        setErrorMsg('');
        setSuccessMsg('');

        // Validate password match
        if (formData.password && formData.password !== formData.confirmPassword) {
            setStatus('error');
            setErrorMsg('Passwords do not match');
            return;
        }

        try {
            const updateData = {
                name: formData.name,
                email: formData.email,
                phone: formData.phone,
                address: formData.address
            };

            if (formData.password) {
                updateData.password = formData.password;
            }

            const response = await api.put('/users/me', updateData);
            setUser(response.data);
            localStorage.setItem('fusion_user', JSON.stringify(response.data));
            setStatus('success');
            setSuccessMsg('Profile updated successfully!');
            
            // Clear password fields
            setFormData(prev => ({ ...prev, password: '', confirmPassword: '' }));
            
            setTimeout(() => setStatus('idle'), 3000);
        } catch (error) {
            setStatus('error');
            setErrorMsg(error.response?.data?.detail || 'Failed to update profile');
        }
    };

    const tabs = [
        { icon: User, label: 'Profile', id: 'profile' },
        { icon: Bell, label: 'Notifications', id: 'notifications' },
        { icon: Shield, label: 'Security', id: 'security' },
        { icon: CreditCard, label: 'Billing', id: 'billing' },
    ];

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
                        {tabs.map((tab, i) => (
                            <button
                                key={i}
                                onClick={() => setActiveTab(tab.id)}
                                className={`w-full flex items-center justify-between px-6 py-4 rounded-2xl text-xs font-black uppercase tracking-widest transition-all shadow-sm ${
                                    activeTab === tab.id
                                        ? 'bg-primary-blue text-white shadow-primary-blue/20'
                                        : 'bg-white border border-gray-100 text-slate-400 hover:bg-slate-50'
                                }`}
                            >
                                <span className="flex items-center gap-3">
                                    <tab.icon className="w-4 h-4" />
                                    {tab.label}
                                </span>
                                {activeTab === tab.id && <div className="w-1.5 h-1.5 bg-accent-red rounded-full" />}
                            </button>
                        ))}
                    </div>

                    <div className="md:col-span-3">
                        {activeTab === 'profile' && (
                            <div className="bg-white p-10 rounded-[2.5rem] border border-gray-100 shadow-xl shadow-gray-200/20">
                                <h3 className="text-2xl font-black text-primary-blue mb-8 font-heading tracking-tight uppercase text-sm">Personal Information</h3>
                                
                                {status === 'success' && (
                                    <div className="mb-6 flex items-center gap-3 p-4 bg-green-50 text-green-700 rounded-2xl text-sm font-bold">
                                        <CheckCircle className="w-5 h-5" />
                                        {successMsg}
                                    </div>
                                )}

                                {status === 'error' && (
                                    <div className="mb-6 flex items-center gap-3 p-4 bg-red-50 text-red-700 rounded-2xl text-sm font-bold">
                                        <AlertCircle className="w-5 h-5" />
                                        {errorMsg}
                                    </div>
                                )}

                                <form onSubmit={handleSubmit} className="space-y-6">
                                    <div className="grid md:grid-cols-2 gap-4">
                                        <div className="space-y-3">
                                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] block ml-1">Full Name *</label>
                                            <input
                                                type="text"
                                                name="name"
                                                required
                                                className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-4 focus:ring-primary-blue/5 transition-all font-medium placeholder:text-slate-300"
                                                placeholder="John Doe"
                                                value={formData.name}
                                                onChange={handleInputChange}
                                            />
                                        </div>
                                        <div className="space-y-3">
                                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] block ml-1">Email Address *</label>
                                            <input
                                                type="email"
                                                name="email"
                                                required
                                                className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-4 focus:ring-primary-blue/5 transition-all font-medium placeholder:text-slate-300"
                                                placeholder="john@example.com"
                                                value={formData.email}
                                                onChange={handleInputChange}
                                            />
                                        </div>
                                    </div>

                                    <div className="grid md:grid-cols-2 gap-4">
                                        <div className="space-y-3">
                                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] block ml-1">Phone Number</label>
                                            <input
                                                type="tel"
                                                name="phone"
                                                className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-4 focus:ring-primary-blue/5 transition-all font-medium placeholder:text-slate-300"
                                                placeholder="+91 9876543210"
                                                value={formData.phone}
                                                onChange={handleInputChange}
                                            />
                                        </div>
                                        <div className="space-y-3">
                                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] block ml-1">Address</label>
                                            <input
                                                type="text"
                                                name="address"
                                                className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-4 focus:ring-primary-blue/5 transition-all font-medium placeholder:text-slate-300"
                                                placeholder="Your address"
                                                value={formData.address}
                                                onChange={handleInputChange}
                                            />
                                        </div>
                                    </div>

                                    <div className="grid md:grid-cols-2 gap-4">
                                        <div className="space-y-3">
                                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] block ml-1">New Password</label>
                                            <input
                                                type="password"
                                                name="password"
                                                className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-4 focus:ring-primary-blue/5 transition-all font-medium placeholder:text-slate-300"
                                                placeholder="Leave blank to keep current"
                                                value={formData.password}
                                                onChange={handleInputChange}
                                            />
                                        </div>
                                        <div className="space-y-3">
                                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] block ml-1">Confirm Password</label>
                                            <input
                                                type="password"
                                                name="confirmPassword"
                                                className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-4 focus:ring-primary-blue/5 transition-all font-medium placeholder:text-slate-300"
                                                placeholder="Confirm new password"
                                                value={formData.confirmPassword}
                                                onChange={handleInputChange}
                                            />
                                        </div>
                                    </div>

                                    <button
                                        type="submit"
                                        disabled={status === 'submitting'}
                                        className="w-fit px-12 py-4 bg-primary-blue text-white font-black uppercase tracking-widest text-xs rounded-2xl hover:bg-accent-red hover:-translate-y-1 transition-all shadow-xl shadow-primary-blue/20 flex items-center gap-3 disabled:opacity-50 disabled:translate-y-0"
                                    >
                                        <Save className="w-4 h-4" />
                                        {status === 'submitting' ? 'Saving...' : 'Save Changes'}
                                    </button>
                                </form>
                            </div>
                        )}

                        {activeTab !== 'profile' && (
                            <div className="bg-white p-10 rounded-[2.5rem] border border-gray-100 shadow-xl shadow-gray-200/20">
                                <h3 className="text-2xl font-black text-primary-blue mb-8 font-heading tracking-tight uppercase text-sm">
                                    {tabs.find(t => t.id === activeTab)?.label}
                                </h3>
                                <div className="text-center py-20">
                                    <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                                        {React.createElement(tabs.find(t => t.id === activeTab)?.icon, { className: "w-8 h-8 text-slate-400" })}
                                    </div>
                                    <p className="text-slate-500 font-medium">This feature is coming soon.</p>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};
