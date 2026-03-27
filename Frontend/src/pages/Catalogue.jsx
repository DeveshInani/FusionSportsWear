import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Filter, ChevronRight, Share2, Info, ShoppingBag, ShieldCheck, Palette } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { SectionWrapper } from '@/components/common/SectionWrapper';
import { cn } from '@/utils/cn';

const categories = ['All', 'T-Shirts', 'Shirts', 'Pants', 'Tracks', 'Jerseys', 'Hoodies', 'Sports Wear'];

const ProductCard = ({ product, onEnquire }) => {
    const [isFlipped, setIsFlipped] = useState(false);

    return (
        <div
            className="relative h-[450px] w-full perspective-1000 group cursor-pointer"
            onMouseEnter={() => setIsFlipped(true)}
            onMouseLeave={() => setIsFlipped(false)}
        >
            <motion.div
                className="w-full h-full relative preserve-3d transition-transform duration-700"
                animate={{ rotateY: isFlipped ? 180 : 0 }}
            >
                {/* Front */}
                <div className="absolute inset-0 backface-hidden rounded-radius-custom overflow-hidden bg-white shadow-sm border group-hover:shadow-lg transition-all duration-500">
                    <div className="h-2/3 overflow-hidden">
                        <img
                            src={product.image_url || 'https://via.placeholder.com/400x300?text=No+Image'}
                            alt={product.name}
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                    </div>
                    <div className="p-7">
                        <span className="text-[10px] uppercase font-black tracking-[0.2em] text-accent-red mb-3 block">{product.category}</span>
                        <h3 className="text-xl font-bold font-heading text-primary-blue line-clamp-1 tracking-tight">{product.name}</h3>
                        <p className="text-slate-500 text-sm mt-1 font-medium italic">{product.fabric}</p>
                        <div className="mt-6 flex items-center justify-between">
                            <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-100">Institutional Bulk</span>
                            <div className="flex gap-2">
                                <button className="p-2.5 bg-slate-50 rounded-xl text-primary-blue hover:bg-primary-blue hover:text-white transition-all shadow-inner border border-slate-100">
                                    <Info className="w-4 h-4" />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Back */}
                <div className="absolute inset-0 backface-hidden rotate-y-180 rounded-radius-custom bg-primary-blue p-10 flex flex-col justify-between text-white shadow-2xl border border-white/5">
                    <div>
                        <h3 className="text-xl font-bold font-heading mb-4 text-sky-blue">{product.name}</h3>
                        <div className="space-y-4">
                            <div>
                                <p className="text-[10px] uppercase font-bold text-gray-400 mb-1">Technical Specs</p>
                                <p className="text-sm font-medium">{product.fabric}</p>
                            </div>
                            <div>
                                <p className="text-[10px] uppercase font-bold text-gray-400 mb-1">Default Printing</p>
                                <p className="text-sm font-medium">{product.printing}</p>
                            </div>
                            <div>
                                <p className="text-[10px] uppercase font-bold text-gray-400 mb-1">Available MOQ</p>
                                <p className="text-sm font-medium">50 Units / Batch</p>
                            </div>
                        </div>
                    </div>
                    <button
                        onClick={() => onEnquire(product)}
                        className="w-full py-4 bg-accent-red text-white font-black uppercase text-xs tracking-widest rounded-xl hover:bg-red-700 transition-all flex items-center justify-center gap-3 shadow-xl shadow-accent-red/20 active:scale-95"
                    >
                        Request Quote <ChevronRight className="w-4 h-4" />
                    </button>
                </div>
            </motion.div>
        </div>
    );
};

import api from '@/services/api';
import { useAuth } from '@/hooks/useAuth';
import { Modal } from '@/components/common/Modal';

export const Catalogue = () => {
    const { user } = useAuth();
    const [searchParams, setSearchParams] = useSearchParams();
    const group = searchParams.get('group') || 'all';
    const initialCategory = searchParams.get('category') || 'All';

    const [products, setProducts] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [selectedCategory, setSelectedCategory] = useState(initialCategory);
    const [searchQuery, setSearchQuery] = useState('');

    // Enquiry Form State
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
        setSelectedCategory(initialCategory);
    }, [initialCategory, group]);

    useEffect(() => {
        const fetchProducts = async () => {
            setIsLoading(true);
            try {
                const response = await api.get('/catalogue/', {
                    params: {
                        category: selectedCategory !== 'All' ? selectedCategory : undefined,
                        group: group !== 'all' ? group : undefined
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
    }, [selectedCategory, group]);

    const handleEnquireClick = (product) => {
        setSelectedProduct(product);
        setIsEnquiryModalOpen(true);
        setSubmitStatus(null);
    };

    const handleEnquirySubmit = async (e) => {
        if (e) e.preventDefault();

        if (!selectedProduct) {
            setErrorMessage('Session expired. Please select the product again.');
            return;
        }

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
            // Reset form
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
            console.error('Enquiry failed:', error);
            const msg = error.response?.data?.detail || error.message || 'Connection lost. Please try again.';
            setErrorMessage(msg);
            setSubmitStatus('error');
        } finally {
            setIsSubmitting(false);
        }
    };

    const filteredProducts = useMemo(() => {
        return products.filter(p => {
            const matchSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                (p.description && p.description.toLowerCase().includes(searchQuery.toLowerCase()));
            return matchSearch;
        });
    }, [products, searchQuery]);

    return (
        <div className="pt-16 pb-24 px-6 min-h-screen bg-gray-50/50">
            <div className="max-w-7xl mx-auto">
                {/* Modern Header */}
                <div className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-8">
                    <div className="grow">
                        <div className="flex items-center gap-3 mb-6">
                            <span className="w-10 h-[3px] bg-accent-red rounded-full" />
                            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-accent-red">Premium Manufacturing</span>
                        </div>
                        <h1 className="text-6xl md:text-7xl font-black font-heading text-primary-blue mb-8 capitalize leading-[0.95] tracking-tighter">
                            {group === 'all' ? 'Product Portfolio' : `${group} Solutions`}
                        </h1>
                        <p className="text-slate-500 max-w-2xl text-xl leading-relaxed font-medium">
                            {group === 'sports'
                                ? 'Elite technical apparel designed for peak athletic performance. High-durability, moisture-wicking fabrics engineered for competition.'
                                : group === 'uniform'
                                    ? 'Enterprise-grade corporate and institutional identities. Precision-tailored uniforms reflecting your organization\'s excellence.'
                                    : 'Explore our comprehensive range of institutional and athletic garments. Tailored for quality, durability, and brand impact.'}
                        </p>
                    </div>

                    <div className="flex flex-col gap-4">
                        <div className="relative w-full md:w-96 group">
                            <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5 group-focus-within:text-accent-red transition-colors" />
                            <input
                                type="text"
                                placeholder="Search products..."
                                className="w-full pl-16 pr-6 py-5 bg-white border-0 rounded-3xl shadow-sm focus:ring-4 focus:ring-accent-red/10 transition-all text-primary-blue font-medium placeholder:text-gray-300"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>

                        {/* Group Switcher Tabs */}
                        <div className="flex p-1.5 bg-white rounded-2xl shadow-sm self-start md:self-end">
                            {['all', 'sports', 'uniform'].map((g) => (
                                <button
                                    key={g}
                                    onClick={() => setSearchParams({ group: g })}
                                    className={cn(
                                        "px-8 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all shadow-sm",
                                        group === g
                                            ? "bg-accent-red text-white shadow-lg shadow-accent-red/20"
                                            : "text-slate-400 hover:text-primary-blue hover:bg-slate-50"
                                    )}
                                >
                                    {g}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Design Studio Banner */}
                <div className="mb-16 bg-linear-to-r from-primary-blue to-blue-950 rounded-[3rem] p-8 md:p-12 relative overflow-hidden shadow-2xl group border border-white/5">
                    <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 group-hover:opacity-20 transition-opacity">
                        <Palette className="w-full h-full scale-150 rotate-12" />
                    </div>
                    <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
                        <div className="max-w-xl text-center md:text-left">
                            <span className="px-4 py-2 bg-accent-red text-white rounded-full text-[10px] font-black uppercase tracking-widest mb-4 inline-block">Interactive Experience</span>
                            <h2 className="text-3xl md:text-4xl font-bold text-white font-heading mb-4">Make Your Own Design</h2>
                            <p className="text-gray-400 font-medium">
                                Not finding the perfect match? Use our interactive 3D studio to create your own custom apparel. Choose colours, add logos, and place bulk orders instantly.
                            </p>
                        </div>
                        <button 
                            onClick={() => window.location.href = '/design-studio'}
                            className="px-10 py-5 bg-accent-red text-white font-black rounded-2xl flex items-center gap-3 hover:bg-white hover:text-primary-blue transition-all shadow-xl hover:-translate-y-1"
                        >
                            Open Design Studio <Palette className="w-5 h-5" />
                        </button>
                    </div>
                </div>

                <div className="flex flex-col lg:flex-row gap-16">
                    {/* Refined Sidebar */}
                    <div className="lg:w-72 shrink-0">
                        <div className="sticky top-28 bg-white p-8 rounded-4xl shadow-sm border border-gray-100">
                            <div className="flex items-center justify-between mb-8 pb-4 border-b border-gray-50">
                                <div className="flex items-center gap-3 text-primary-blue font-black text-xs uppercase tracking-widest">
                                    <Filter className="w-4 h-4 text-accent-red" />
                                    <span>Categories</span>
                                </div>
                                <span className="text-[10px] font-bold text-gray-300">{filteredProducts.length} Results</span>
                            </div>
                            <div className="flex flex-wrap lg:flex-col gap-1">
                                {(group === 'sports' ? sportsCategories : group === 'uniform' ? uniformCategories : categories).map(cat => (
                                    <button
                                        key={cat}
                                        onClick={() => setSelectedCategory(cat)}
                                        className={cn(
                                            "w-full px-5 py-4 text-left text-sm rounded-2xl transition-all flex items-center justify-between group/cat",
                                            selectedCategory === cat
                                                ? "bg-accent-red/10 text-accent-red font-bold pl-8 ring-1 ring-accent-red/20"
                                                : "bg-transparent text-gray-500 hover:bg-gray-50 hover:pl-7"
                                        )}
                                    >
                                        <span>{cat}</span>
                                        <ChevronRight className={cn(
                                            "w-4 h-4 transition-all opacity-0 -translate-x-2",
                                            selectedCategory === cat ? "opacity-100 translate-x-0" : "group-hover/cat:opacity-100 group-hover/cat:translate-x-0"
                                        )} />
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Premium Grid */}
                    <div className="grow">
                        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-10">
                            <AnimatePresence mode="popLayout">
                                {filteredProducts.map((product, idx) => (
                                    <motion.div
                                        key={product.id}
                                        layout
                                        initial={{ opacity: 0, y: 30 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, scale: 0.9 }}
                                        transition={{ duration: 0.5, delay: idx * 0.05 }}
                                    >
                                        <ProductCard
                                            product={product}
                                            onEnquire={handleEnquireClick}
                                        />
                                    </motion.div>
                                ))}
                            </AnimatePresence>
                        </div>

                        {filteredProducts.length === 0 && !isLoading && (
                            <div className="text-center py-20 bg-gray-50 rounded-3xl">
                                <p className="text-gray-500 italic">No products matched your criteria.</p>
                            </div>
                        )}

                        {isLoading && (
                            <div className="flex justify-center py-20">
                                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-coffee"></div>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Enquiry Modal */}
            <Modal
                isOpen={isEnquiryModalOpen}
                onClose={() => setIsEnquiryModalOpen(false)}
                title={`Enquire: ${selectedProduct?.name}`}
            >
                {submitStatus === 'success' ? (
                    <div className="py-12 text-center">
                        <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                            <ShieldCheck className="w-8 h-8" />
                        </div>
                        <h3 className="text-xl font-bold text-coffee-dark mb-2">Enquiry Sent!</h3>
                        <p className="text-gray-500">We'll get back to you shortly.</p>
                    </div>
                ) : (
                    <form onSubmit={handleEnquirySubmit} className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-1">
                                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Full Name</label>
                                <input
                                    type="text"
                                    required
                                    className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl outline-none focus:ring-2 focus:ring-coffee/20"
                                    value={enquiryForm.name}
                                    onChange={(e) => setEnquiryForm({ ...enquiryForm, name: e.target.value })}
                                />
                            </div>
                            <div className="space-y-1">
                                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Email Address</label>
                                <input
                                    type="email"
                                    required
                                    className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl outline-none focus:ring-2 focus:ring-coffee/20"
                                    value={enquiryForm.email}
                                    onChange={(e) => setEnquiryForm({ ...enquiryForm, email: e.target.value })}
                                />
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-1">
                                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Phone Number</label>
                                <input
                                    type="tel"
                                    className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl outline-none focus:ring-2 focus:ring-coffee/20"
                                    value={enquiryForm.phone}
                                    onChange={(e) => setEnquiryForm({ ...enquiryForm, phone: e.target.value })}
                                />
                            </div>
                            <div className="space-y-1">
                                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Min. Quantity</label>
                                <input
                                    type="number"
                                    min="1"
                                    className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl outline-none focus:ring-2 focus:ring-coffee/20"
                                    value={enquiryForm.quantity}
                                    onChange={(e) => {
                                        const val = parseInt(e.target.value);
                                        setEnquiryForm({ ...enquiryForm, quantity: isNaN(val) ? '' : val });
                                    }}
                                />
                            </div>
                        </div>
                        <div className="space-y-1">
                            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Special Requirements</label>
                            <textarea
                                rows="3"
                                className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl outline-none focus:ring-2 focus:ring-coffee/20"
                                placeholder="Fabric preferences, sizing break-up, logo placement details..."
                                value={enquiryForm.message}
                                onChange={(e) => setEnquiryForm({ ...enquiryForm, message: e.target.value })}
                            />
                        </div>
                        {submitStatus === 'error' && (
                            <div className="p-3 bg-red-50 border border-red-100 rounded-xl">
                                <p className="text-[10px] text-red-600 font-bold uppercase tracking-widest mb-1">Submission Failed</p>
                                <p className="text-xs text-red-500 font-medium italic">{errorMessage || 'Something went wrong. Please try again.'}</p>
                            </div>
                        )}
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="w-full py-4 bg-coffee text-white font-bold rounded-xl shadow-lg hover:bg-coffee-dark disabled:opacity-50 transition-all flex items-center justify-center gap-2"
                        >
                            {isSubmitting ? 'Sending...' : 'Submit Institutional Enquiry'} <ChevronRight className="w-4 h-4" />
                        </button>
                    </form>
                )}
            </Modal>
        </div>
    );
};
