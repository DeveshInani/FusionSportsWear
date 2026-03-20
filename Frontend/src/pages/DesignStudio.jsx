import React, { useState, useEffect, useRef } from 'react';
import { Canvas as FabricCanvas, Path, IText, FabricImage, Shadow, Rect } from 'fabric';
import { Canvas as ThreeCanvas, useFrame, useLoader } from '@react-three/fiber';
import { OrbitControls, useGLTF, Stage, PresentationControls, ContactShadows, Decal, useTexture } from '@react-three/drei';
import * as THREE from 'three';
import { DashboardLayout } from '../components/DashboardLayout';
import { Upload, Download, ShoppingBag, Layout, Type as TypeIcon, Palette, Layers, Save, Trash2, Undo2, Redo2, Box } from 'lucide-react';
import api from '../utils/api';
import { useNavigate } from 'react-router-dom';

const GARMENT_TYPES = [
    { id: 'tshirt', name: 'T-Shirt', icon: '👕' },
    { id: 'hoodie', name: 'Hoodie', icon: '🧥' },
    { id: 'pants', name: 'Pants', icon: '👖' },
    { id: 'shorts', name: 'Shorts', icon: '🩳' }
];

const COLORS = [
    '#FFFFFF', '#000000', '#FF0000', '#0000FF', '#00FF00', '#FFFF00', '#FF00FF', '#00FFFF',
    '#C0C0C0', '#808080', '#F43F5E', '#8B5CF6', '#10B981', '#F59E0B', '#3B82F6', '#6366F1'
];

const MODELS = {
    tshirt: 'https://raw.githubusercontent.com/pmndrs/drei-assets/master/shirt_baked_2.glb',
    hoodie: 'https://raw.githubusercontent.com/pmndrs/drei-assets/master/shirt_baked_2.glb', // Fallback for demo
    pants: 'https://raw.githubusercontent.com/pmndrs/drei-assets/master/shirt_baked_2.glb', // Fallback for demo
    shorts: 'https://raw.githubusercontent.com/pmndrs/drei-assets/master/shirt_baked_2.glb' // Fallback for demo
};

const Garment3D = ({ modelUrl, textures, color }) => {
    const { scene } = useGLTF(modelUrl);

    // Find the main mesh
    let mesh = null;
    scene.traverse((child) => {
        if (child.isMesh && !mesh) mesh = child;
    });

    if (!mesh) return null;

    return (
        <group dispose={null} scale={2.5} rotation={[0, 0, 0]} position={[0, -0.5, 0]}>
            <mesh
                geometry={mesh.geometry}
                material={mesh.material}
                material-color={color}
            >
                {textures.front && (
                    <Decal
                        position={[0, 0.04, 0.15]}
                        rotation={[0, 0, 0]}
                        scale={0.25}
                        map={textures.front}
                        depthTest={true}
                    />
                )}
                {textures.back && (
                    <Decal
                        position={[0, 0.04, -0.15]}
                        rotation={[0, Math.PI, 0]}
                        scale={0.25}
                        map={textures.back}
                        depthTest={true}
                    />
                )}
            </mesh>
        </group>
    );
};

export const DesignStudio = () => {
    const [garment, setGarment] = useState('tshirt');
    const [color, setColor] = useState('#FFFFFF');
    const [view, setView] = useState('front');
    const [viewStates, setViewStates] = useState({ front: null, back: null });
    const [show3D, setShow3D] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [message, setMessage] = useState({ type: '', text: '' });
    const [error, setError] = useState(null);
    const [history, setHistory] = useState([]);
    const [historyStep, setHistoryStep] = useState(-1);

    const canvasRef = useRef(null);
    const fabricCanvas = useRef(null);
    const [threeTexture, setThreeTexture] = useState({ front: null, back: null });
    const navigate = useNavigate();

    // Undo/Redo logic
    const saveHistory = () => {
        if (!fabricCanvas.current) return;
        const json = fabricCanvas.current.toJSON();
        const newHistory = history.slice(0, historyStep + 1);
        newHistory.push(json);
        setHistory(newHistory);
        setHistoryStep(newHistory.length - 1);
        updateThreeTexture();
    };

    const undo = () => {
        if (historyStep > 0) {
            const step = historyStep - 1;
            fabricCanvas.current.loadFromJSON(history[step], () => {
                fabricCanvas.current.renderAll();
                setHistoryStep(step);
                updateThreeTexture();
            });
        }
    };

    const redo = () => {
        if (historyStep < history.length - 1) {
            const step = historyStep + 1;
            fabricCanvas.current.loadFromJSON(history[step], () => {
                fabricCanvas.current.renderAll();
                setHistoryStep(step);
                updateThreeTexture();
            });
        }
    };

    const updateThreeTexture = () => {
        if (fabricCanvas.current) {
            // Hide mockup background before exporting
            const canvas = fabricCanvas.current;
            const bg = canvas.backgroundImage;
            canvas.backgroundImage = null;
            canvas.renderAll();

            const dataUrl = canvas.toDataURL({ format: 'png', quality: 1, multiplier: 2 });

            // Restore mockup
            canvas.backgroundImage = bg;
            canvas.renderAll();

            const loader = new THREE.TextureLoader();
            loader.load(dataUrl, (texture) => {
                setThreeTexture(prev => ({ ...prev, [view]: texture }));
            });
        }
    };

    useEffect(() => {
        let canvas = null;
        const initCanvas = async () => {
            try {
                if (!canvasRef.current) return;

                console.log("Initializing Fabric V7 Canvas...");
                canvas = new FabricCanvas(canvasRef.current, {
                    width: 500,
                    height: 600,
                    backgroundColor: '#ffffff',
                    preserveObjectStacking: true
                });

                fabricCanvas.current = canvas;

                canvas.on('object:added', saveHistory);
                canvas.on('object:modified', saveHistory);
                canvas.on('object:removed', saveHistory);

                // Add a simple test object
                try {
                    const testText = new IText('Custom Wear', {
                        left: 175,
                        top: 250,
                        fontSize: 24,
                        fill: '#333',
                        fontFamily: 'Montserrat'
                    });
                    canvas.add(testText);
                } catch (e) {
                    console.error("Failed to add test text:", e);
                }

                updateGarmentBase(canvas);
                saveHistory();
            } catch (err) {
                console.error("Canvas Registry/Init Error:", err);
                setError(`Canvas Error: ${err.message}`);
            }
        };

        const timeoutId = setTimeout(initCanvas, 100); // Give DOM a moment

        return () => {
            clearTimeout(timeoutId);
            if (canvas) {
                console.log("Cleaning up canvas");
                canvas.dispose();
            }
        };
    }, []);

    useEffect(() => {
        if (fabricCanvas.current) {
            updateGarmentBase(fabricCanvas.current);
        }
    }, [garment, color, view]);

    useEffect(() => {
        if (fabricCanvas.current) {
            // Save current view state before switching
            const currentJSON = fabricCanvas.current.toJSON();
            setViewStates(prev => ({ ...prev, [view === 'front' ? 'back' : 'front']: currentJSON }));

            // Load new view state
            if (viewStates[view]) {
                fabricCanvas.current.loadFromJSON(viewStates[view], () => {
                    fabricCanvas.current.renderAll();
                    updateGarmentBase(fabricCanvas.current);
                    updateThreeTexture();
                });
            } else {
                fabricCanvas.current.clear();
                fabricCanvas.current.backgroundColor = '#ffffff';
                updateGarmentBase(fabricCanvas.current);
            }
        }
    }, [view]);

    const MOCKUPS = {
        tshirt: {
            front: 'https://raw.githubusercontent.com/DeveshInani/Fusion-SportsWear/main/Frontend/public/mockups/tshirt-front.png',
            back: 'https://raw.githubusercontent.com/DeveshInani/Fusion-SportsWear/main/Frontend/public/mockups/tshirt-back.png'
        },
        hoodie: {
            front: 'https://raw.githubusercontent.com/DeveshInani/Fusion-SportsWear/main/Frontend/public/mockups/hoodie-front.png',
            back: 'https://raw.githubusercontent.com/DeveshInani/Fusion-SportsWear/main/Frontend/public/mockups/hoodie-back.png'
        },
        pants: {
            front: 'https://raw.githubusercontent.com/DeveshInani/Fusion-SportsWear/main/Frontend/public/mockups/pants-front.png',
            back: 'https://raw.githubusercontent.com/DeveshInani/Fusion-SportsWear/main/Frontend/public/mockups/pants-back.png'
        },
        shorts: {
            front: 'https://raw.githubusercontent.com/DeveshInani/Fusion-SportsWear/main/Frontend/public/mockups/shorts-front.png',
            back: 'https://raw.githubusercontent.com/DeveshInani/Fusion-SportsWear/main/Frontend/public/mockups/shorts-back.png'
        }
    };

    const updateGarmentBase = (canvas) => {
        if (!canvas) return;
        const mockupUrl = MOCKUPS[garment]?.[view];

        // Remove existing mockup and color layers
        const layers = canvas.getObjects().filter(obj => obj.id === 'garment_mockup' || obj.id === 'color_overlay');
        layers.forEach(obj => canvas.remove(obj));

        if (mockupUrl) {
            FabricImage.fromURL(mockupUrl, { crossOrigin: 'anonymous' }).then((img) => {
                img.set({
                    selectable: false,
                    evented: false,
                    id: 'garment_mockup'
                });
                img.scaleToWidth(canvas.width);
                canvas.add(img);
                canvas.sendToBack(img);

                // Add color overlay with multiply blend
                const overlay = new Path(img.path || "", { // This is tricky with images, easier to use a rect with globalCompositeOperation
                    left: 0,
                    top: 0,
                    width: canvas.width,
                    height: canvas.height,
                    fill: color,
                    globalCompositeOperation: 'multiply',
                    selectable: false,
                    evented: false,
                    id: 'color_overlay',
                    opacity: 0.8
                });

                // Better approach: use a Rect that covers the mockup area
                const rect = new Rect({
                    left: 0,
                    top: 0,
                    width: canvas.width,
                    height: canvas.height,
                    fill: color,
                    globalCompositeOperation: 'multiply',
                    selectable: false,
                    evented: false,
                    id: 'color_overlay'
                });
                canvas.add(rect);
                canvas.sendToBack(rect);
                canvas.sendToBack(img);

                canvas.renderAll();
            }).catch(() => {
                drawGarmentPath(canvas);
            });
        } else {
            drawGarmentPath(canvas);
        }
    };

    const drawGarmentPath = (canvas) => {
        try {
            const objects = canvas.getObjects().filter(obj => obj.id === 'garment_base');
            objects.forEach(obj => canvas.remove(obj));

            let pathStr = '';
            if (garment === 'tshirt') {
                pathStr = "M 150 100 L 350 100 L 350 200 L 450 200 L 450 350 L 350 350 L 350 550 L 150 550 L 150 350 L 50 350 L 50 200 L 150 200 Z";
            } else if (garment === 'hoodie') {
                pathStr = "M 150 100 L 200 50 L 300 50 L 350 100 L 350 200 L 450 200 L 450 350 L 350 350 L 350 550 L 150 550 L 150 350 L 50 350 L 50 200 L 150 200 Z";
            } else if (garment === 'pants') {
                pathStr = "M 150 50 L 350 50 L 350 550 L 260 550 L 250 300 L 240 550 L 150 550 Z";
            } else if (garment === 'shorts') {
                pathStr = "M 150 50 L 350 50 L 350 300 L 260 300 L 250 150 L 240 300 L 150 300 Z";
            }

            const base = new Path(pathStr, {
                fill: color,
                stroke: '#D1D5DB',
                strokeWidth: 2,
                id: 'garment_base',
                selectable: false,
                evented: false
            });

            canvas.add(base);
            canvas.sendToBack(base);
            canvas.renderAll();
        } catch (e) {
            console.error("Garment Update Error:", e);
        }
    };

    const addText = () => {
        try {
            const text = new IText('Your Text', {
                left: 200,
                top: 250,
                fontFamily: 'sans-serif',
                fill: '#333',
                fontSize: 24
            });
            fabricCanvas.current.add(text);
            fabricCanvas.current.setActiveObject(text);
        } catch (e) {
            alert("Error adding text");
        }
    };

    const handleLogoUpload = (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (f) => {
            const data = f.target.result;
            FabricImage.fromURL(data).then((img) => {
                img.scale(0.15);
                img.set({
                    left: 200,
                    top: 200
                });
                fabricCanvas.current.add(img);
                fabricCanvas.current.setActiveObject(img);
            }).catch(err => {
                console.error("Image Load Error:", err);
                alert("Failed to load image");
            });
        };
        reader.readAsDataURL(file);
    };

    const deleteActive = () => {
        const active = fabricCanvas.current.getActiveObject();
        if (active) {
            fabricCanvas.current.remove(active);
            saveHistory();
        }
    };

    const resetCanvas = () => {
        if (window.confirm("Are you sure you want to reset this design?")) {
            fabricCanvas.current.clear();
            fabricCanvas.current.backgroundColor = '#ffffff';
            updateGarmentBase(fabricCanvas.current);
            saveHistory();
        }
    };

    const exportDesign = () => {
        const dataURL = fabricCanvas.current.toDataURL({ format: 'png', quality: 1 });
        const link = document.createElement('a');
        link.download = `fusion-design-${garment}.png`;
        link.href = dataURL;
        link.click();
    };

    const placeOrder = async () => {
        setIsLoading(true);
        setMessage({ type: '', text: '' });
        try {
            const dataURL = fabricCanvas.current.toDataURL({ format: 'png' });
            await api.post('/custom-orders/', {
                garment_type: garment,
                garment_color: color,
                design_image: dataURL,
                notes: `Client design: ${garment} in ${color}`
            });
            setMessage({ type: 'success', text: 'Design submitted! Redirecting...' });
            setTimeout(() => navigate('/dashboard/customer'), 2000);
        } catch (err) {
            setMessage({ type: 'error', text: 'Submission failed. Please try again.' });
        } finally {
            setIsLoading(false);
        }
    };

    if (error) {
        return (
            <DashboardLayout title="Support Needed">
                <div className="bg-red-50 p-12 rounded-[2.5rem] border border-red-100 text-center max-w-2xl mx-auto shadow-sm">
                    <h2 className="text-2xl font-black text-red-700 font-heading mb-4">Initialization Failed</h2>
                    <p className="text-red-500 font-medium mb-8 leading-relaxed">{error}</p>
                    <button
                        onClick={() => window.location.reload()}
                        className="px-8 py-4 bg-red-600 text-white font-bold rounded-2xl shadow-lg hover:bg-red-700 transition-all"
                    >
                        Refresh Application
                    </button>
                </div>
            </DashboardLayout>
        );
    }

    return (
        <DashboardLayout title="Custom Design Hub">
            <div className="grid lg:grid-cols-12 gap-8 mb-10">
                {/* Tools Sidebar */}
                <div className="lg:col-span-3 space-y-6">
                    <div className="bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm">
                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-4 flex items-center gap-2">
                            <Layout className="w-3 h-3" /> Select Apparel
                        </label>
                        <div className="grid grid-cols-2 gap-3">
                            {GARMENT_TYPES.map(type => (
                                <button
                                    key={type.id}
                                    onClick={() => setGarment(type.id)}
                                    className={`p-4 rounded-2xl flex flex-col items-center justify-center gap-2 transition-all ${garment === type.id ? 'bg-primary-blue text-white shadow-xl scale-105' : 'bg-slate-50 text-slate-400 hover:bg-slate-100'
                                        }`}
                                >
                                    <span className="text-2xl">{type.icon}</span>
                                    <span className="text-[9px] font-black uppercase tracking-widest">{type.name}</span>
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm">
                        <div className="flex justify-between items-center mb-4">
                            <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] flex items-center gap-2">
                                <Palette className="w-3 h-3" /> Color Palette
                            </label>
                            <input
                                type="color"
                                value={color}
                                onChange={(e) => setColor(e.target.value)}
                                className="w-8 h-8 rounded-full border-none cursor-pointer overflow-hidden shadow-inner"
                            />
                        </div>
                        <div className="grid grid-cols-4 gap-2">
                            {COLORS.map(c => (
                                <button
                                    key={c}
                                    onClick={() => setColor(c)}
                                    className={`w-10 h-10 rounded-xl border-2 transition-all ${color === c ? 'border-accent-red scale-110' : 'border-transparent'
                                        }`}
                                    style={{ backgroundColor: c }}
                                />
                            ))}
                        </div>
                    </div>

                    <div className="bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm">
                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-4 flex items-center gap-2">
                            <Undo2 className="w-3 h-3" /> History Controls
                        </label>
                        <div className="flex gap-2">
                            <button onClick={undo} disabled={historyStep <= 0} className="flex-1 p-4 bg-slate-50 text-slate-600 rounded-xl flex items-center justify-center gap-2 hover:bg-slate-100 disabled:opacity-50 transition-all border border-slate-100 shadow-sm">
                                <Undo2 className="w-4 h-4" /> Undo
                            </button>
                            <button onClick={redo} disabled={historyStep >= history.length - 1} className="flex-1 p-4 bg-slate-50 text-slate-600 rounded-xl flex items-center justify-center gap-2 hover:bg-slate-100 disabled:opacity-50 transition-all border border-slate-100 shadow-sm">
                                <Redo2 className="w-4 h-4" /> Redo
                            </button>
                        </div>
                    </div>

                    <div className="bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm">
                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-4 flex items-center gap-2">
                            <Layers className="w-3 h-3" /> Creative Assets
                        </label>
                        <div className="space-y-3">
                            <button onClick={addText} className="w-full p-4 bg-slate-50 text-primary-blue text-xs font-black uppercase tracking-widest rounded-xl flex items-center justify-center gap-2 hover:bg-primary-blue hover:text-white transition-all border border-slate-100 shadow-sm">
                                <TypeIcon className="w-4 h-4" /> Add Text
                            </button>
                            <label className="w-full p-4 bg-slate-50 text-accent-red text-xs font-black uppercase tracking-widest rounded-xl flex items-center justify-center gap-2 hover:bg-accent-red hover:text-white transition-all cursor-pointer border border-slate-100 shadow-sm">
                                <Upload className="w-4 h-4" /> Upload Logo
                                <input type="file" className="hidden" accept="image/*" onChange={handleLogoUpload} />
                            </label>
                            <button onClick={resetCanvas} className="w-full p-4 bg-red-50 text-red-600 text-xs font-black uppercase tracking-widest rounded-xl flex items-center justify-center gap-2 hover:bg-red-600 hover:text-white transition-all border border-red-100 shadow-sm">
                                <Trash2 className="w-4 h-4" /> Clear All
                            </button>
                        </div>
                    </div>
                </div>

                {/* Main Studio View */}
                <div className="lg:col-span-6 flex flex-col items-center">
                    <div className="w-full bg-white p-6 md:p-10 rounded-[3rem] border border-gray-100 shadow-2xl relative overflow-hidden mb-6 ring-1 ring-gray-50 flex flex-col items-center">
                        <div className="w-full h-[500px] flex items-center justify-center">
                            {show3D ? (
                                <div className="w-full h-full cursor-grab active:cursor-grabbing">
                                    <ThreeCanvas camera={{ position: [0, 0, 10], fov: 25 }}>
                                        <ambientLight intensity={0.5} />
                                        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} />
                                        <pointLight position={[-10, -10, -10]} />
                                        <React.Suspense fallback={null}>
                                            <Stage environment="city" intensity={0.6}>
                                                <Garment3D modelUrl={MODELS[garment]} textures={threeTexture} color={color} />
                                            </Stage>
                                        </React.Suspense>
                                        <OrbitControls makeDefault minPolarAngle={Math.PI / 2.5} maxPolarAngle={Math.PI / 1.5} />
                                    </ThreeCanvas>
                                </div>
                            ) : (
                                <canvas ref={canvasRef} className="max-w-full h-auto drop-shadow-2xl" />
                            )}
                        </div>
                    </div>

                    <div className="flex gap-4 p-2 bg-white rounded-2xl shadow-sm border border-gray-50">
                        <button
                            onClick={() => setShow3D(!show3D)}
                            className={`px-8 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] transition-all flex items-center gap-2 ${show3D ? 'bg-accent-red text-white' : 'bg-primary-blue text-white hover:scale-105'
                                }`}
                        >
                            <Box className="w-4 h-4" />
                            {show3D ? 'Switch to 2D Editor' : 'View in 3D Live'}
                        </button>
                        {!show3D && ['front', 'back'].map(v => (
                            <button
                                key={v}
                                onClick={() => setView(v)}
                                className={`px-8 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] transition-all ${view === v ? 'bg-primary-blue text-white' : 'bg-transparent text-slate-400 hover:text-primary-blue'
                                    }`}
                            >
                                {v} View

                            </button>
                        ))}
                    </div>
                </div>

                {/* Review & Order */}
                <div className="lg:col-span-3 h-full">
                    <div className="bg-primary-blue rounded-[2rem] p-10 text-white h-full flex flex-col justify-between shadow-2xl border border-white/5 relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-accent-red/20 blur-[80px] -mr-16 -mt-16" />
                        <div>
                            <span className="text-accent-red text-[10px] font-black uppercase tracking-[0.3em] mb-4 block">Finalize Project</span>
                            <h3 className="font-bold font-heading text-2xl mb-4 text-white">Review Design</h3>
                            <p className="text-gray-400 text-xs font-medium leading-relaxed mb-6">
                                Standard production lead time: 12-14 business days after digital approval.
                            </p>
                        </div>

                        <div className="space-y-4 pt-10 border-t border-white/5">
                            {message.text && (
                                <div className={`p-4 rounded-2xl text-[10px] font-black uppercase tracking-widest text-center ${message.type === 'success' ? 'bg-green-500/10 text-green-400' : 'bg-red-500/10 text-red-400'}`}>
                                    {message.text}
                                </div>
                            )}

                            <button onClick={exportDesign} className="w-full py-4 bg-white/5 border border-white/10 text-white text-xs font-bold rounded-2xl flex items-center justify-center gap-3 hover:bg-white/10 transition-all">
                                <Download className="w-5 h-5" /> Save Mockup
                            </button>
                            <button
                                onClick={placeOrder}
                                disabled={isLoading}
                                className="w-full py-5 bg-accent-red text-white font-black text-xs uppercase tracking-[0.2em] rounded-3xl flex items-center justify-center gap-3 hover:bg-white hover:text-primary-blue shadow-2xl shadow-accent-red/30 transition-all disabled:opacity-50"
                            >
                                <ShoppingBag className="w-6 h-6" /> {isLoading ? 'Processing...' : 'Request Production'}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
};
