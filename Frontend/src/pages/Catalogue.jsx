import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Filter, ChevronRight, Share2, Info } from 'lucide-react';
import { SectionWrapper } from '../components/SectionWrapper';
import { cn } from '../utils/cn';

const categories = ['All', 'T-Shirts', 'Shirts', 'Pants', 'Tracks', 'Jerseys', 'Hoodies', 'Sports Wear'];

const mockProducts = [
    { id: 1, name: 'Precision Performance Jersey', category: 'Jerseys', fabric: 'Dry-Fit Micro Polyester', printing: 'Sublimation', img: 'https://images.unsplash.com/photo-1574634534894-89d7576c8259?auto=format&fit=crop&q=80&w=800' },
    { id: 2, name: 'Classic Corporate Polo', category: 'T-Shirts', fabric: 'Pique Cotton 240 GSM', printing: 'Embroidery', img: 'https://images.unsplash.com/photo-1581655353564-df123a1eb820?auto=format&fit=crop&q=80&w=800' },
    { id: 3, name: 'Institutional Drill Pant', category: 'Pants', fabric: 'Heavy Cotton Twill', printing: 'Plain', img: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&q=80&w=800' },
    { id: 4, name: 'Athletic Training Track', category: 'Tracks', fabric: 'Super-Poly Brushed', printing: 'Vineyl Heat Press', img: 'https://images.unsplash.com/photo-1552674605-db6ffd4facb5?auto=format&fit=crop&q=80&w=800' },
    { id: 5, name: 'Premium School Hoodie', category: 'Hoodies', fabric: 'Cotton-Fleece 320 GSM', printing: 'DTF Printing', img: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=800' },
    { id: 6, name: 'Corporate Oxford Shirt', category: 'Shirts', fabric: 'Poly-Cotton Blend', printing: 'Pocket Embroidery', img: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&q=80&w=800' },
    { id: 7, name: 'Rugby Specialized Tee', category: 'Sports Wear', fabric: 'Honeycomb Spandex', printing: 'Full Sublimation', img: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&q=80&w=800' },
    { id: 8, name: 'Executive Formal Trouser', category: 'Pants', fabric: 'Viscose Rayon Mix', printing: 'None', img: 'https://images.unsplash.com/photo-1624372333417-640a7a405537?auto=format&fit=crop&q=80&w=800' },
];

const ProductCard = ({ product }) => {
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
                            src={product.img}
                            alt={product.name}
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                    </div>
                    <div className="p-6">
                        <span className="text-[10px] uppercase tracking-widest font-bold text-coffee mb-2 block">{product.category}</span>
                        <h3 className="text-lg font-bold font-heading text-coffee-dark line-clamp-1">{product.name}</h3>
                        <p className="text-gray-500 text-sm mt-1">{product.fabric}</p>
                        <div className="mt-4 flex items-center justify-between">
                            <span className="text-xs font-semibold text-sky-blue-dark">B2B Bulk-Only</span>
                            <div className="flex gap-2">
                                <button className="p-2 bg-coffee-pale rounded-full text-coffee hover:bg-coffee hover:text-white transition-colors">
                                    <Info className="w-4 h-4" />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Back */}
                <div className="absolute inset-0 backface-hidden rotate-y-180 rounded-radius-custom bg-coffee-dark p-8 flex flex-col justify-between text-white shadow-xl">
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
                    <button className="w-full py-3 bg-white text-coffee-dark font-bold rounded-lg hover:bg-sky-blue transition-colors flex items-center justify-center gap-2">
                        Enquire Now <ChevronRight className="w-4 h-4" />
                    </button>
                </div>
            </motion.div>
        </div>
    );
};

export const Catalogue = () => {
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [searchQuery, setSearchQuery] = useState('');

    const filteredProducts = useMemo(() => {
        return mockProducts.filter(p => {
            const matchCat = selectedCategory === 'All' || p.category === selectedCategory;
            const matchSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                p.fabric.toLowerCase().includes(searchQuery.toLowerCase());
            return matchCat && matchSearch;
        });
    }, [selectedCategory, searchQuery]);

    return (
        <div className="pt-32 pb-24 px-6 min-h-screen bg-white">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
                    <div>
                        <h1 className="text-4xl md:text-5xl font-bold font-heading text-coffee-dark mb-4">Product Catalogue</h1>
                        <p className="text-gray-500 max-w-lg">Browse our premium manufacturing range. All items are customizable for your institutional branding requirements.</p>
                    </div>
                    <div className="relative w-full md:w-80">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                        <input
                            type="text"
                            placeholder="Search fabric or product..."
                            className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-100 rounded-radius-custom focus:outline-none focus:ring-2 focus:ring-coffee/20 transition-all"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>
                </div>

                <div className="flex flex-col lg:flex-row gap-12">
                    {/* Sidebar */}
                    <div className="lg:w-64 flex-shrink-0">
                        <div className="sticky top-28">
                            <div className="flex items-center gap-2 mb-6 text-coffee-dark font-bold">
                                <Filter className="w-5 h-5" />
                                <span>Filters</span>
                            </div>
                            <div className="flex flex-wrap lg:flex-col gap-2">
                                {categories.map(cat => (
                                    <button
                                        key={cat}
                                        onClick={() => setSelectedCategory(cat)}
                                        className={cn(
                                            "px-4 py-2 text-left text-sm rounded-lg transition-all border",
                                            selectedCategory === cat
                                                ? "bg-coffee text-white border-coffee shadow-sm"
                                                : "bg-white text-gray-600 border-gray-100 hover:border-coffee/30"
                                        )}
                                    >
                                        {cat}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Grid */}
                    <div className="flex-grow">
                        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
                            <AnimatePresence mode="popLayout">
                                {filteredProducts.map(product => (
                                    <motion.div
                                        key={product.id}
                                        layout
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0.9 }}
                                        transition={{ duration: 0.4 }}
                                    >
                                        <ProductCard product={product} />
                                    </motion.div>
                                ))}
                            </AnimatePresence>
                        </div>

                        {filteredProducts.length === 0 && (
                            <div className="text-center py-20 bg-gray-50 rounded-3xl">
                                <p className="text-gray-500 italic">No products matched your criteria.</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};
