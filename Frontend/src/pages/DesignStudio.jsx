import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Canvas as FabricCanvas, Path, IText, FabricImage, Shadow, Rect } from 'fabric';
import { Canvas as ThreeCanvas } from '@react-three/fiber';
import { OrbitControls, useGLTF, Stage, Decal } from '@react-three/drei';
import * as THREE from 'three';
import { motion, AnimatePresence } from 'framer-motion';
import { 
    Upload, Download, ShoppingBag, Layout, Type as TypeIcon, 
    Palette, Layers, Save, Trash2, Undo2, Redo2, Box, 
    Maximize2, Grid3X3, Sliders, ChevronRight, X, Info,
    Eye, MousePointer2, Plus, Zap, Cpu
} from 'lucide-react';
import { DashboardLayout } from '@/layouts/DashboardLayout';
import api from '@/services/api';
import { useNavigate } from 'react-router-dom';

const GARMENT_TYPES = [
    { id: 'tshirt', name: 'T-Shirt', icon: '👕', multiplier: 1 },
    { id: 'jacket', name: 'Jacket', icon: '🧥', multiplier: 1.1 },
    { id: 'shorts', name: 'Shorts', icon: '🩳', multiplier: 0.9 },
    { id: 'cap', name: 'Cap', icon: '🧢', multiplier: 0.8 },
];

const COLORS = [
    '#FFFFFF', '#000000', '#EF4444', '#0EA5E9', '#10B981', '#F59E0B', '#8B5CF6', '#64748B'
];

const MODELS = {
    tshirt: '/assets/3d/tshirt/model.glb',
    jacket: '/assets/3d/jacket/model.glb',
    shorts: '/assets/3d/shorts/model.glb',
    cap: '/assets/3d/cap/Cap.glb',
};

const Garment3D = ({ modelUrl, textures, color, view }) => {
    const { scene } = useGLTF(modelUrl);
    const mesh = useMemo(() => {
        let m = null;
        scene.traverse((c) => { if (c.isMesh && !m) m = c; });
        return m;
    }, [scene]);

    if (!mesh) return null;

    return (
        <group dispose={null} scale={2.5} position={[0, -0.5, 0]}>
            <mesh geometry={mesh.geometry} material={mesh.material} material-color={color}>
                {view === 'front' && textures.front && (
                    <Decal position={[0, 0.04, 0.15]} rotation={[0, 0, 0]} scale={0.25} map={textures.front} />
                )}
                {view === 'back' && textures.back && (
                    <Decal position={[0, 0.04, -0.15]} rotation={[0, Math.PI, 0]} scale={0.25} map={textures.back} />
                )}
            </mesh>
        </group>
    );
};

export const DesignStudio = () => {
    const [garment, setGarment] = useState('tshirt');
    const [color, setColor] = useState('#FFFFFF');
    const [view, setView] = useState('front');
    const [isLoading, setIsLoading] = useState(false);
    const [activeTab, setActiveTab] = useState('apparel'); // apparel, design, layers
    const [canvasDim, setCanvasDim] = useState({ w: 450, h: 540 });
    const [history, setHistory] = useState([]);
    const [historyStep, setHistoryStep] = useState(-1);
    const [leftSidebarOpen, setLeftSidebarOpen] = useState(true);
    const [cameraZ, setCameraZ] = useState(10);
    const [quantity, setQuantity] = useState('');
    const [purpose, setPurpose] = useState('');
    const [material, setMaterial] = useState('');


    const canvasRef = useRef(null);
    const fabricCanvas = useRef(null);
    const containerRef = useRef(null);
    const [threeTexture, setThreeTexture] = useState({ front: null, back: null });
    const navigate = useNavigate();

    const saveHistory = () => {
        if (!fabricCanvas.current) return;
        const json = fabricCanvas.current.toJSON();
        setHistory(prev => {
            const newState = prev.slice(0, historyStep + 1);
            return [...newState, json];
        });
        setHistoryStep(prev => prev + 1);
    };

    const undo = () => {
        if (historyStep <= 0 || !fabricCanvas.current) return;
        const nextStep = historyStep - 1;
        setHistoryStep(nextStep);
        fabricCanvas.current.loadFromJSON(history[nextStep], () => {
            fabricCanvas.current.renderAll();
            throttleSync(0);
        });
    };

    const redo = () => {
        if (historyStep >= history.length - 1 || !fabricCanvas.current) return;
        const nextStep = historyStep + 1;
        setHistoryStep(nextStep);
        fabricCanvas.current.loadFromJSON(history[nextStep], () => {
            fabricCanvas.current.renderAll();
            throttleSync(0);
        });
    };

    // 1. Responsive Canvas Logic
    useEffect(() => {
        const updateSize = () => {
            if (containerRef.current) {
                const width = Math.min(containerRef.current.clientWidth - 40, 500);
                const height = width * 1.2;
                setCanvasDim({ w: width, h: height });
                if (fabricCanvas.current) {
                    fabricCanvas.current.setDimensions({ width, height });
                    fabricCanvas.current.renderAll();
                }
            }
        };

        const canvas = new FabricCanvas(canvasRef.current, {
            width: canvasDim.w,
            height: canvasDim.h,
            backgroundColor: 'transparent',
            preserveObjectStacking: true,
            selectionLineWidth: 1,
            selectionColor: 'rgba(14, 165, 233, 0.1)'
        });

        fabricCanvas.current = canvas;
        updateSize();
        window.addEventListener('resize', updateSize);

        canvas.on('object:added', () => { saveHistory(); throttleSync(); });
        canvas.on('object:modified', () => { saveHistory(); throttleSync(); });
        canvas.on('object:removed', () => { saveHistory(); throttleSync(); });

        updateGarmentBase(canvas);

        return () => {
            window.removeEventListener('resize', updateSize);
            canvas.dispose();
        };
    }, []);

    const throttleSync = (delay = 500) => {
        if (window._syncTimeout) clearTimeout(window._syncTimeout);
        window._syncTimeout = setTimeout(updateThreeTexture, delay);
    };

    const updateThreeTexture = () => {
        if (fabricCanvas.current) {
            const dataUrl = fabricCanvas.current.toDataURL({ format: 'png', quality: 1, multiplier: 2 });
            const loader = new THREE.TextureLoader();
            loader.load(dataUrl, (t) => setThreeTexture(prev => ({ ...prev, [view]: t })));
        }
    };

    const MOCKUPS = {
        tshirt: {
            front: 'https://raw.githubusercontent.com/DeveshInani/Fusion-SportsWear/main/Frontend/public/mockups/tshirt-front.png',
            back: 'https://raw.githubusercontent.com/DeveshInani/Fusion-SportsWear/main/Frontend/public/mockups/tshirt-back.png'
        },
        jacket: {
            front: 'https://raw.githubusercontent.com/DeveshInani/Fusion-SportsWear/main/Frontend/public/mockups/tshirt-front.png',
            back: 'https://raw.githubusercontent.com/DeveshInani/Fusion-SportsWear/main/Frontend/public/mockups/tshirt-back.png'
        },
        shorts: {
            front: 'https://raw.githubusercontent.com/DeveshInani/Fusion-SportsWear/main/Frontend/public/mockups/tshirt-front.png',
            back: 'https://raw.githubusercontent.com/DeveshInani/Fusion-SportsWear/main/Frontend/public/mockups/tshirt-back.png'
        },
        cap: {
            front: 'https://raw.githubusercontent.com/DeveshInani/Fusion-SportsWear/main/Frontend/public/mockups/tshirt-front.png',
            back: 'https://raw.githubusercontent.com/DeveshInani/Fusion-SportsWear/main/Frontend/public/mockups/tshirt-back.png'
        }
    };

    const updateGarmentBase = (canvas) => {
        if (!canvas) return;
        const mockupUrl = MOCKUPS[garment]?.[view];
        canvas.getObjects().forEach(o => { if (o.id === 'mockup' || o.id === 'overlay') canvas.remove(o); });

        if (mockupUrl) {
            FabricImage.fromURL(mockupUrl, { crossOrigin: 'anonymous' }).then((img) => {
                img.set({ selectable: false, evented: false, id: 'mockup' });
                img.scaleToWidth(canvas.width);
                canvas.add(img);
                canvas.sendToBack(img);

                const rect = new Rect({
                    left: 0, top: 0, width: canvas.width, height: canvas.height,
                    fill: color, globalCompositeOperation: 'multiply',
                    selectable: false, evented: false, id: 'overlay', opacity: 0.9
                });
                canvas.add(rect);
                canvas.sendToBack(rect);
                canvas.renderAll();
            });
        }
    };

    useEffect(() => { if (fabricCanvas.current) updateGarmentBase(fabricCanvas.current); }, [garment, color, view]);

    const addText = () => {
        const text = new IText('TEXT HERE', {
            left: canvasDim.w/2 - 50, top: canvasDim.h/2,
            fontFamily: 'Inter', fill: '#000000', fontSize: 24, fontWeight: 'bold',
            textAlign: 'center', shadow: new Shadow({ blur: 2, color: 'rgba(0,0,0,0.1)', offsetX: 2, offsetY: 2 })
        });
        fabricCanvas.current.add(text);
        fabricCanvas.current.setActiveObject(text);
        saveHistory();
        throttleSync();
    };

    const handleUpload = (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = (f) => {
            FabricImage.fromURL(f.target.result).then(img => {
                img.scaleToWidth(150);
                img.set({ left: 100, top: 100 });
                fabricCanvas.current.add(img);
                fabricCanvas.current.setActiveObject(img);
                saveHistory();
                throttleSync();
            });
        };
        reader.readAsDataURL(file);
    };

    const submitOrder = async () => {
        setIsLoading(true);
        try {
            const data = fabricCanvas.current.toDataURL({ format: 'png' });
            const orderData = {
                garment_type: garment,
                garment_color: color,
                design_image: data,
                quantity: quantity ? parseInt(quantity) : null,
                purpose: purpose || null,
                material: material || null
            };
            await api.post('/custom-orders/', orderData);
            navigate('/dashboard/customer');
        } catch (e) {
            alert("Failed to submit design. Please try again.");
        } finally { setIsLoading(false); }
    };

    return (
        <DashboardLayout title="Design Studio">
            <div className="flex flex-col lg:flex-row gap-8 h-[calc(100vh-12rem)] relative" ref={containerRef}>
                {/* Design Controls */}
                <div className={`flex flex-col gap-6 relative z-10 transition-all ${leftSidebarOpen ? 'lg:w-80' : 'lg:w-20'}`}>
                    <div className="flex justify-end px-2">
                        <button onClick={() => setLeftSidebarOpen(prev => !prev)} className="text-slate-500 hover:text-primary-blue text-xs font-bold">{leftSidebarOpen ? '<<' : '>>'}</button>
                    </div>
                    <div className="bg-white/80 backdrop-blur-3xl rounded-[2.5rem] border border-slate-100 p-8 shadow-2xl flex-grow overflow-y-auto">
                        <div className="flex items-center gap-4 mb-10">
                            <div className="p-3 bg-primary-blue rounded-xl text-white shadow-xl">
                                <Sliders className="w-5 h-5" />
                            </div>
                            <div>
                                <h3 className="text-sm font-black uppercase tracking-widest text-slate-900">Design Settings</h3>
                                <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest">Customization</p>
                            </div>
                        </div>

                        {/* Tabs */}
                        <div className="flex bg-slate-50 rounded-2xl p-1.5 mb-10 gap-1 border border-slate-100/50">
                            {[
                                { id: 'apparel', icon: Layout },
                                { id: 'design', icon: TypeIcon },
                                { id: 'layers', icon: Layers }
                            ].map(tab => (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id)}
                                    className={`flex-1 py-3 rounded-xl flex items-center justify-center transition-all ${activeTab === tab.id ? 'bg-white text-primary-blue shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
                                >
                                    <tab.icon className="w-4 h-4" />
                                </button>
                            ))}
                        </div>

                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeTab}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: 10 }}
                                className="space-y-8"
                            >
                                {activeTab === 'apparel' && (
                                    <>
                                        <div>
                                            <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-300 mb-5">Apparel Type</h4>
                                            <div className="grid grid-cols-2 gap-3">
                                                {GARMENT_TYPES.map(g => (
                                                    <button
                                                        key={g.id} onClick={() => setGarment(g.id)}
                                                        className={`p-4 rounded-2xl border transition-all ${garment === g.id ? 'bg-primary-blue text-white border-primary-blue shadow-lg scale-[1.02]' : 'bg-slate-50 text-slate-400 border-slate-100'}`}
                                                    >
                                                        <span className="text-2xl block mb-2">{g.icon}</span>
                                                        <span className="text-[9px] font-black uppercase tracking-widest">{g.name}</span>
                                                    </button>
                                                ))}
                                            </div>
                                        </div>
                                        <div>
                                            <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-300 mb-5">Select Color</h4>
                                            <div className="flex flex-wrap gap-2.5">
                                                {COLORS.map(c => (
                                                    <button
                                                        key={c} onClick={() => setColor(c)}
                                                        className={`w-10 h-10 rounded-xl border-2 transition-all ${color === c ? 'border-accent-red scale-110 shadow-lg' : 'border-transparent'}`}
                                                        style={{ backgroundColor: c }}
                                                    />
                                                ))}
                                            </div>
                                        </div>

                                        <div className="space-y-4">
                                            <div>
                                                <label className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-300 mb-3 block">Quantity (Optional)</label>
                                                <input
                                                    type="number"
                                                    value={quantity}
                                                    onChange={(e) => setQuantity(e.target.value)}
                                                    placeholder="e.g. 100"
                                                    className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-blue/20 transition-all"
                                                />
                                            </div>
                                            <div>
                                                <label className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-300 mb-3 block">Purpose (Optional)</label>
                                                <input
                                                    type="text"
                                                    value={purpose}
                                                    onChange={(e) => setPurpose(e.target.value)}
                                                    placeholder="e.g. School Uniform"
                                                    className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-blue/20 transition-all"
                                                />
                                            </div>
                                            <div>
                                                <label className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-300 mb-3 block">Material (Optional)</label>
                                                <input
                                                    type="text"
                                                    value={material}
                                                    onChange={(e) => setMaterial(e.target.value)}
                                                    placeholder="e.g. Cotton"
                                                    className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-blue/20 transition-all"
                                                />
                                            </div>
                                        </div>
                                    </>
                                )}

                                {activeTab === 'design' && (
                                    <>
                                        <div className="space-y-4">
                                            <button onClick={addText} className="w-full flex items-center justify-between p-5 bg-slate-900 text-white rounded-[1.5rem] hover:bg-primary-blue transition-all group overflow-hidden relative shadow-xl shadow-slate-900/10">
                                                <div className="flex items-center gap-4 relative z-10">
                                                    <Plus className="w-4 h-4" />
                                                    <span className="text-[10px] font-black uppercase tracking-widest">Add Text</span>
                                                </div>
                                                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                            </button>
                                            <label className="w-full flex items-center justify-between p-5 bg-white border border-slate-200 text-slate-900 rounded-[1.5rem] hover:border-primary-blue hover:text-primary-blue transition-all group cursor-pointer shadow-lg shadow-slate-100">
                                                <div className="flex items-center gap-4">
                                                    <Upload className="w-4 h-4" />
                                                    <span className="text-[10px] font-black uppercase tracking-widest">Upload Image</span>
                                                </div>
                                                <input type="file" className="hidden" accept="image/*" onChange={handleUpload} />
                                                <Plus className="w-4 h-4 opacity-30 group-hover:opacity-100" />
                                            </label>
                                        </div>
                                    </>
                                )}

                                {activeTab === 'layers' && (
                                    <div className="space-y-3">
                                        <div className="text-center py-10">
                                            <Layers className="w-8 h-8 text-slate-100 mx-auto mb-4" />
                                            <p className="text-[9px] font-black uppercase tracking-widest text-slate-300">Layers & Elements</p>
                                        </div>
                                    </div>
                                )}
                            </motion.div>
                        </AnimatePresence>
                    </div>

                    <button
                        onClick={submitOrder}
                        disabled={isLoading}
                        className="w-full py-6 bg-accent-red text-white font-black uppercase text-[11px] tracking-[0.3em] rounded-[1.8rem] shadow-2xl shadow-accent-red/30 hover:bg-slate-900 transition-all flex items-center justify-center gap-4 group"
                    >
                        {isLoading ? 'Processing...' : 'Order Custom Design'} 
                        <Zap className="w-4 h-4 group-hover:scale-125 transition-transform" />
                    </button>
                </div>

                {/* Design Canvas */}
                <div className="flex-grow relative flex items-center justify-center bg-slate-50/50 rounded-[4rem] border border-slate-100/50 p-6 md:p-12 overflow-hidden shadow-inner">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(14,165,233,0.03),transparent)]" />
                    
                    {/* View Controls */}
                    <div className="absolute top-10 flex gap-1.5 p-1.5 bg-white/50 backdrop-blur-xl rounded-2xl border border-white/80 shadow-2xl z-20">
                        {['front', 'back'].map(v => (
                            <button
                                key={v} onClick={() => setView(v)}
                                className={`px-6 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all ${view === v ? 'bg-primary-blue text-white shadow-lg' : 'text-slate-400 hover:text-slate-600'}`}
                            >
                                {v.charAt(0).toUpperCase() + v.slice(1)} View
                            </button>
                        ))}
                    </div>

                    {/* Canvas Center */}
                    <div className="relative z-10 transition-all duration-700 hover:scale-[1.01]">
                        {/* 3D rendering panel */}
                        <AnimatePresence mode="wait">
                            <motion.div key="3d" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="w-full h-full min-w-[300px] min-h-[400px]">
                                <ThreeCanvas camera={{ position: [0, 0, cameraZ], fov: 25 }}>
                                    <ambientLight intensity={0.5} />
                                    <Stage environment="city" intensity={0.6}>
                                        <Garment3D modelUrl={MODELS[garment]} textures={threeTexture} color={color} view={view} />
                                    </Stage>
                                    <OrbitControls
                                        makeDefault
                                        minPolarAngle={0}
                                        maxPolarAngle={Math.PI}
                                        minDistance={3}
                                        maxDistance={20}
                                        enableDamping
                                        enableRotate
                                        enablePan={true}
                                        enableZoom
                                        rotateSpeed={1}
                                        zoomSpeed={1}
                                        panSpeed={1}
                                        onChange={throttleSync}
                                    />
                                </ThreeCanvas>
                            </motion.div>
                        </AnimatePresence>

                        <div className="hidden">
                            <canvas ref={canvasRef} width={canvasDim.w} height={canvasDim.h} />
                        </div>
                    </div>

                    {/* Quick Zoom Controls */}
                    <div className="absolute right-10 bottom-10 flex flex-col gap-2 z-20">
                        <button onClick={() => setCameraZ((z) => Math.max(3, z - 1))} className="px-3 py-1 bg-white rounded-full border border-slate-200">Zoom In</button>
                        <button onClick={() => setCameraZ((z) => Math.min(20, z + 1))} className="px-3 py-1 bg-white rounded-full border border-slate-200">Zoom Out</button>
                        <span className="text-xs font-black uppercase tracking-widest text-slate-500">Distance: {cameraZ.toFixed(1)}</span>
                    </div>
                </div>

                {/* Design Info */}
                <div className="hidden xl:flex lg:w-72 flex-col gap-6 relative z-10">
                    <div className="bg-white/80 backdrop-blur-3xl rounded-[2.5rem] border border-slate-100 p-8 shadow-2xl space-y-8">
                        <div className="flex items-center gap-4">
                            <Cpu className="text-primary-blue w-5 h-5" />
                            <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-900">Technical Info</h3>
                        </div>
                        
                        <div className="space-y-6">
                            <div className="flex justify-between items-center bg-slate-50 p-4 rounded-2xl border border-slate-100/50">
                                <span className="text-[9px] font-black uppercase tracking-widest text-slate-400">Resolution</span>
                                <span className="text-[10px] font-black text-primary-blue">High Quality</span>
                            </div>
                            <div className="flex justify-between items-center bg-slate-50 p-4 rounded-2xl border border-slate-100/50">
                                <span className="text-[9px] font-black uppercase tracking-widest text-slate-400">Render</span>
                                <span className="text-[10px] font-black text-accent-red">3D Enabled</span>
                            </div>
                        </div>

                        <div className="pt-6 border-t border-slate-50">
                            <div className="flex items-start gap-4 p-5 bg-primary-blue/5 rounded-[1.5rem] border border-primary-blue/10">
                                <Info className="w-4 h-4 text-primary-blue shrink-0 mt-0.5" />
                                <p className="text-[9px] text-slate-500 font-medium leading-relaxed">
                                    Full HD design previews for high-performance manufacturing quality.
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-slate-900 rounded-[2.5rem] p-8 text-white relative overflow-hidden group">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-primary-blue/20 blur-[60px] rounded-full -mr-16 -mt-16 group-hover:bg-primary-blue/30 transition-all" />
                        <h4 className="text-[9px] font-black uppercase tracking-[0.3em] text-primary-blue mb-4">Save Status</h4>
                        <div className="flex items-center gap-4 cursor-help">
                            <Save className="w-5 h-5 text-white/50" />
                            <span className="text-[10px] font-black uppercase tracking-[0.2em]">Project Saved</span>
                        </div>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
};
