import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ChevronRight, ShoppingBag, ShieldCheck, Mail, Zap, MessageSquare } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { cn } from '@/utils/cn';
import api from '@/services/api';
import { useAuth } from '@/hooks/useAuth';
import { Modal } from '@/components/common/Modal';

const categories = ['All', 'T-Shirts', 'Shirts', 'Pants', 'Tracks', 'Jerseys', 'Hoodies', 'Sports Wear'];

const SimpleProductCard = ({ product, onEnquire }) => {
    return (
        <motion.div
            className="bg-white rounded-[2rem] overflow-hidden shadow-lg hover:shadow-xl transition-all group cursor-pointer border border-slate-100"
            whileHover={{ y: -8 }}
        >
            {/* Product Image */}
            <div className="h-64 bg-slate-50 overflow-hidden relative flex items-center justify-center">
                <img
                    src={product.image_url || 'https://via.placeholder.com/300x300?text=Product'}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-slate-900/5 group-hover:bg-transparent transition-colors" />
            </div>

            {/* Product Info */}
            <div className="p-6">
                <h3 className="text-lg font-black text-slate-900 truncate mb-1">{product.name}</h3>
                <p className="text-[12px] font-bold text-primary-blue mb-4 uppercase tracking-widest">
                    {product.category || 'Product'}
                </p>

                {/* Pricing removed as requested */}

                <button
                    onClick={() => onEnquire(product)}
                    className="w-full py-3 bg-slate-900 hover:bg-primary-blue text-white font-black rounded-xl text-[11px] uppercase tracking-widest transition-all active:scale-95 shadow-lg shadow-slate-200"
                >
                    Enquire
                </button>
            </div>
        </motion.div>
    );
};

export const Catalogue = () => {
    const { user } = useAuth();
    const [searchParams, setSearchParams] = useSearchParams();
    const [products, setProducts] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [searchQuery, setSearchQuery] = useState('');

    const [isEnquiryModalOpen, setIsEnquiryModalOpen] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [enquiryForm, setEnquiryForm] = useState({
        name: '',
        email: '',
        phone: '',
        message: '',
        quantity: 1
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState(null);
    const [errorMessage, setErrorMessage] = useState(null);
    const [newsletterEmail, setNewsletterEmail] = useState('');
    const [newsletterLoading, setNewsletterLoading] = useState(false);

    useEffect(() => {
        if (user) {
            setEnquiryForm(prev => ({
                ...prev,
                name: user.name || '',
                email: user.email || ''
            }));
        }
    }, [user]);

    useEffect(() => {
        const fetchProducts = async () => {
            setIsLoading(true);
            try {
                const response = await api.get('/catalogue/', {
                    params: {
                        category: selectedCategory !== 'All' ? selectedCategory : undefined,
                    }
                });
                setProducts(response.data);
            } catch (error) {
                console.error('Failed to fetch products:', error);
            } finally {
                setIsLoading(false);
            }
        };
        fetchProducts();
    }, [selectedCategory]);

    const handleEnquireClick = (product) => {
        setSelectedProduct(product);
        setIsEnquiryModalOpen(true);
        setSubmitStatus(null);
        setErrorMessage(null);
    };

    const handleWhatsAppChat = () => {
        if (!selectedProduct) return;

        const message = `Hi Fusion SportsWear! I'm interested in this product.

Product: ${selectedProduct.name}
Category: ${selectedProduct.category || 'Product'}
Name: ${enquiryForm.name}
Email: ${enquiryForm.email}
Phone: ${enquiryForm.phone}
Quantity: ${enquiryForm.quantity}
Requirements: ${enquiryForm.message}

Please help me with this enquiry.`;

        const whatsappUrl = `https://wa.me/919849032961?text=${encodeURIComponent(message)}`;
        window.open(whatsappUrl, '_blank');
    };

    const handleEnquirySubmit = async (e) => {
        if (e) e.preventDefault();
        setIsSubmitting(true);
        setErrorMessage(null);

        try {
            const payload = {
                ...enquiryForm,
                product_id: selectedProduct.id,
                user_id: user?.id || null
            };
            await api.post('/enquiries/', payload);
            setSubmitStatus('success');
            setEnquiryForm({
                name: user?.name || '',
                email: user?.email || '',
                phone: '',
                message: '',
                quantity: 1
            });
            setTimeout(() => {
                setIsEnquiryModalOpen(false);
                setSubmitStatus(null);
            }, 3000);
        } catch (error) {
            setErrorMessage(error.response?.data?.detail || 'Failed to send enquiry. Please try again.');
            setSubmitStatus('error');
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleNewsletterSubmit = async (e) => {
        e.preventDefault();
        setNewsletterLoading(true);
        try {
            // Newsletter subscription logic here
            console.log('Newsletter subscription:', newsletterEmail);
            setNewsletterEmail('');
            // Show success message
        } catch (error) {
            console.error('Newsletter subscription failed:', error);
        } finally {
            setNewsletterLoading(false);
        }
    };

    const filteredProducts = useMemo(() => {
        return products.filter(p => {
            const matchSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                (p.description && p.description.toLowerCase().includes(searchQuery.toLowerCase()));
            const matchCategory = selectedCategory === 'All' || p.category === selectedCategory;
            return matchSearch && matchCategory;
        });
    }, [products, searchQuery, selectedCategory]);

    return (
        <div className="min-h-screen bg-white">
            {/* Hero Section */}
            <div className="bg-slate-50 relative pt-32 pb-20 px-6 overflow-hidden">
                <div className="absolute top-0 right-0 w-[60%] h-full bg-primary-blue/5 blur-[120px] rounded-full -mr-[20%] -mt-20"></div>
                <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary-blue/5 blur-[100px] rounded-full -ml-48 translate-y-1/2"></div>

                <div className="max-w-7xl mx-auto relative z-10">
                    <h1 className="text-5xl md:text-8xl font-black text-slate-910 mb-12 leading-tight tracking-tighter uppercase">
                        Find everything <br />
                        you <span className="text-primary-blue">want</span> here
                    </h1>

                    <div className="flex flex-col md:flex-row gap-4 max-w-2xl mb-16">
                        <div className="relative flex-1">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                            <input
                                type="text"
                                placeholder="Search products..."
                                className="w-full pl-12 pr-6 py-5 bg-white border border-slate-200 shadow-xl shadow-slate-200/50 rounded-2xl outline-none focus:ring-4 focus:ring-primary-blue/10 font-bold text-slate-900 placeholder:text-slate-400 transition-all"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>
                        <button
                            onClick={() => window.location.href = '/design-studio'}
                            className="px-8 py-5 bg-[#0ea5e9] text-white font-black rounded-2xl text-[11px] uppercase tracking-[0.2em] shadow-2xl shadow-sky-100 hover:bg-slate-900 transition-all flex items-center gap-3 whitespace-nowrap"
                        >
                            <Zap className="w-4 h-4" /> Custom Design
                        </button>
                    </div>

                    {/* Category Tags */}
                    <div className="flex flex-wrap gap-3">
                        {categories.map(cat => (
                            <button
                                key={cat}
                                onClick={() => setSelectedCategory(cat)}
                                className={cn(
                                    "px-6 py-2.5 font-black text-[11px] uppercase tracking-widest rounded-full transition-all",
                                    selectedCategory === cat
                                        ? "bg-primary-blue text-white shadow-xl shadow-primary-blue/30 scale-105"
                                        : "bg-white border border-slate-100 text-slate-500 hover:border-primary-blue hover:text-primary-blue"
                                )}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="max-w-7xl mx-auto px-6 py-16">
                {/* Promotional Banner */}
                <motion.div
                    className="bg-primary-blue/5 border border-primary-blue/10 rounded-[3rem] p-8 md:p-12 mb-16 flex items-center justify-between text-slate-900 overflow-hidden relative group"
                    whileHover={{ scale: 1.01 }}
                >
                    <div className="absolute right-0 top-0 w-64 h-64 bg-primary-blue/10 rounded-full blur-3xl -mr-32 -mt-32"></div>
                    <div className="relative z-10">
                        <p className="text-[10px] font-black uppercase tracking-[0.3em] text-primary-blue mb-4">Our New Promo</p>
                        <p className="text-3xl md:text-5xl font-black italic tracking-tighter uppercase leading-none">On Selected<br />Products</p>
                    </div>
                    <div className="text-7xl md:text-9xl font-black text-primary-blue/10">20%</div>
                    <div className="absolute right-12 bottom-0 text-7xl md:text-9xl font-black text-primary-blue/5">OFF</div>
                </motion.div>

                {/* Product Grid */}
                <div className="mb-20">
                    <div className="flex items-center justify-between mb-12">
                        <h2 className="text-4xl md:text-5xl font-black text-slate-900">Our Collection</h2>
                        <span className="text-sm font-black text-slate-400 uppercase tracking-widest">
                            {filteredProducts.length} Products
                        </span>
                    </div>

                    {isLoading ? (
                        <div className="flex justify-center py-24">
                            <div className="w-12 h-12 border-4 border-slate-100 border-t-primary-blue rounded-full animate-spin"></div>
                        </div>
                    ) : filteredProducts.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            <AnimatePresence mode="popLayout">
                                {filteredProducts.map((product, idx) => (
                                    <motion.div
                                        key={product.id}
                                        layout
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 0.4, delay: idx * 0.1 }}
                                    >
                                        <SimpleProductCard
                                            product={product}
                                            onEnquire={handleEnquireClick}
                                        />
                                    </motion.div>
                                ))}
                            </AnimatePresence>
                        </div>
                    ) : (
                        <div className="text-center py-24 bg-slate-50 rounded-[2rem] border border-dashed border-slate-200">
                            <ShoppingBag className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                            <p className="text-slate-400 font-bold">No products found</p>
                        </div>
                    )}
                </div>

                {/* Designer's Pick Section */}
                <div className="mb-20">
                    <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-12">Designer's Pick</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {filteredProducts.slice(0, 3).map((product, idx) => (
                            <motion.div
                                key={`featured-${product.id}`}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.4, delay: idx * 0.1 }}
                                className={cn(
                                    "rounded-[2rem] overflow-hidden bg-slate-50 cursor-pointer group relative",
                                    idx === 0 ? "md:col-span-2 md:row-span-2 h-96 md:h-auto" : ""
                                )}
                                onClick={() => handleEnquireClick(product)}
                            >
                                <div className="h-full p-8 flex flex-col justify-between relative overflow-hidden">
                                    <div className="absolute inset-0 opacity-10 group-hover:opacity-20 transition-opacity">
                                        <img
                                            src={product.image_url || 'https://via.placeholder.com/400x400'}
                                            alt={product.name}
                                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                        />
                                    </div>
                                    <div className="relative z-10">
                                        <h3 className="text-xl md:text-2xl font-black text-slate-900 mb-2">{product.name}</h3>
                                        <p className="text-sm text-slate-600">{product.description || 'Premium Quality'}</p>
                                    </div>
                                    <button className="w-full py-3 bg-slate-900 text-white font-black rounded-xl text-sm uppercase hover:bg-primary-blue transition-all">
                                        View
                                    </button>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Newsletter Section */}
                <motion.div
                    className="bg-white border border-slate-100 rounded-[4rem] p-16 text-center relative overflow-hidden group shadow-[0_40px_100px_rgba(14,165,233,0.05)]"
                    whileHover={{ y: -5 }}
                >
                    <div className="absolute top-0 right-0 w-96 h-96 bg-primary-blue/5 blur-[100px] rounded-full -mr-48 -mt-48 transition-transform group-hover:scale-110 duration-700"></div>
                    <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary-blue/5 blur-[80px] rounded-full -ml-32 translate-y-1/2"></div>

                    <div className="relative z-10 max-w-2xl mx-auto">
                        <div className="w-20 h-20 bg-slate-50 text-primary-blue rounded-3xl flex items-center justify-center mx-auto mb-10 shadow-inner group-hover:bg-primary-blue group-hover:text-white transition-all duration-500">
                            <Mail className="w-8 h-8" />
                        </div>
                        <h3 className="text-4xl md:text-6xl font-black mb-6 uppercase tracking-tighter text-slate-900 leading-none">Stay in with<span className="text-primary-blue"> Fusion</span></h3>
                        <p className="text-slate-400 text-[10px] mb-12 font-bold uppercase tracking-[0.4em] max-w-sm mx-auto">
                            Join our exclusive catalogue updates and limited drops
                        </p>

                        <form onSubmit={handleNewsletterSubmit} className="flex gap-4 max-w-md mx-auto">
                            <input
                                type="email"
                                placeholder="Your Email"
                                value={newsletterEmail}
                                onChange={(e) => setNewsletterEmail(e.target.value)}
                                required
                                className="flex-1 px-10 py-6 bg-slate-50 border border-slate-100 rounded-[2rem] outline-none text-slate-900 font-bold placeholder:text-slate-400 focus:ring-4 focus:ring-primary-blue/10 transition-all shadow-inner"
                            />
                            <button
                                type="submit"
                                disabled={newsletterLoading}
                                className="px-14 py-6 bg-primary-blue text-white font-black rounded-[2rem] transition-all active:scale-95 uppercase text-[10px] tracking-[0.3em] shadow-2xl shadow-primary-blue/20 hover:bg-slate-900"
                            >
                                Subscribe
                            </button>
                        </form>
                    </div>
                </motion.div>
            </div>

            {/* Enquiry Modal */}
            <Modal
                isOpen={isEnquiryModalOpen}
                onClose={() => setIsEnquiryModalOpen(false)}
                title={`Enquire: ${selectedProduct?.name}`}
            >
                {submitStatus === 'success' ? (
                    <div className="py-20 text-center">
                        <div className="w-20 h-20 bg-green-50 text-green-500 rounded-[2rem] flex items-center justify-center mx-auto mb-8 shadow-inner">
                            <ShieldCheck className="w-10 h-10" />
                        </div>
                        <h3 className="text-3xl font-black text-slate-900 mb-4 tracking-tighter uppercase">Enquiry Sent</h3>
                        <p className="text-slate-400 text-sm font-bold leading-relaxed">Thank you for your enquiry. Our team will contact you shortly.</p>
                    </div>
                ) : (
                    <form onSubmit={handleEnquirySubmit} className="space-y-6 p-4">
                        <div className="grid grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-xs font-black text-slate-600 uppercase tracking-widest">Name *</label>
                                <input
                                    type="text" required
                                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-purple-500 font-bold"
                                    value={enquiryForm.name}
                                    onChange={(e) => setEnquiryForm({ ...enquiryForm, name: e.target.value })}
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-black text-slate-600 uppercase tracking-widest">Email *</label>
                                <input
                                    type="email" required
                                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-purple-500 font-bold"
                                    value={enquiryForm.email}
                                    onChange={(e) => setEnquiryForm({ ...enquiryForm, email: e.target.value })}
                                />
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-xs font-black text-slate-600 uppercase tracking-widest">Phone</label>
                                <input
                                    type="tel"
                                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-purple-500 font-bold"
                                    value={enquiryForm.phone}
                                    onChange={(e) => setEnquiryForm({ ...enquiryForm, phone: e.target.value })}
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-black text-slate-600 uppercase tracking-widest">Quantity *</label>
                                <input
                                    type="number" min="1" required
                                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-purple-500 font-bold"
                                    value={enquiryForm.quantity}
                                    onChange={(e) => setEnquiryForm({ ...enquiryForm, quantity: e.target.value })}
                                />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-black text-slate-600 uppercase tracking-widest">Message</label>
                            <textarea
                                rows="4"
                                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-purple-500 font-bold resize-none"
                                placeholder="Your requirements..."
                                value={enquiryForm.message}
                                onChange={(e) => setEnquiryForm({ ...enquiryForm, message: e.target.value })}
                            />
                        </div>
                        {submitStatus === 'error' && (
                            <div className="p-4 bg-red-50 border border-red-200 rounded-xl">
                                <p className="text-xs text-red-600 font-black uppercase mb-1">Error</p>
                                <p className="text-sm text-red-500">{errorMessage}</p>
                            </div>
                        )}
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="w-full py-4 bg-slate-900 hover:bg-primary-blue text-white font-black uppercase tracking-widest rounded-xl transition-all active:scale-95 shadow-xl shadow-slate-200"
                        >
                            {isSubmitting ? 'Sending...' : 'Send Enquiry'}
                        </button>

                        <div className="flex items-center gap-4">
                            <div className="flex-1 h-px bg-slate-200"></div>
                            <span className="text-slate-400 text-[10px] font-black uppercase tracking-widest px-2">or</span>
                            <div className="flex-1 h-px bg-slate-200"></div>
                        </div>

                        <button
                            type="button"
                            onClick={handleWhatsAppChat}
                            className="w-full py-4 bg-green-500 hover:bg-green-600 text-white font-black uppercase tracking-widest rounded-xl transition-all active:scale-95 shadow-xl shadow-green-200 flex items-center justify-center gap-3"
                        >
                            Chat on WhatsApp
                            <MessageSquare className="w-4 h-4" />
                        </button>
                    </form>
                )}
            </Modal>
        </div>
    );
};
