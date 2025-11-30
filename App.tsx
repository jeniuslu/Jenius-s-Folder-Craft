
import React, { useState, useRef, useEffect } from 'react';
import { Download, Globe } from 'lucide-react';
import { 
  DesignMode, 
  FolderConfig, 
  Language,
  Preset,
  TRANSLATIONS,
  DEFAULT_FOLDER_COLOR, 
  DEFAULT_TEXT_COLOR, 
  DEFAULT_FONT_SIZE, 
  DEFAULT_TEXT_X, 
  DEFAULT_TEXT_Y, 
  DEFAULT_LETTER_SPACING,
  DEFAULT_LINE_HEIGHT,
  DEFAULT_FONT_WEIGHT,
  DEFAULT_IMAGE_SCALE_W,
  DEFAULT_IMAGE_SCALE_H,
  DEFAULT_IMAGE_X, 
  DEFAULT_IMAGE_Y, 
  DEFAULT_IMAGE_ZOOM, 
  DEFAULT_IMAGE_PAN_X, 
  DEFAULT_IMAGE_PAN_Y, 
  DEFAULT_NATURAL_WIDTH, 
  DEFAULT_NATURAL_HEIGHT 
} from './types';
import { FolderSvg } from './components/FolderSvg';
import { Controls } from './components/Controls';
import { PresetBar } from './components/PresetBar';
import { downloadSvgAsPng } from './utils/imageUtils';

const PRESETS_STORAGE_KEY = 'jenius_folder_presets_v1';

const App: React.FC = () => {
  const [language, setLanguage] = useState<Language>('EN');
  const [presets, setPresets] = useState<Preset[]>([]);
  const [config, setConfig] = useState<FolderConfig>({
    mode: DesignMode.IMAGE,
    baseColor: DEFAULT_FOLDER_COLOR,
    imageSrc: null,
    text: '',
    textColor: DEFAULT_TEXT_COLOR,
    fontSize: DEFAULT_FONT_SIZE,
    textX: DEFAULT_TEXT_X,
    textY: DEFAULT_TEXT_Y,
    letterSpacing: DEFAULT_LETTER_SPACING,
    lineHeight: DEFAULT_LINE_HEIGHT,
    fontWeight: DEFAULT_FONT_WEIGHT,
    imageScaleW: DEFAULT_IMAGE_SCALE_W,
    imageScaleH: DEFAULT_IMAGE_SCALE_H,
    imageX: DEFAULT_IMAGE_X,
    imageY: DEFAULT_IMAGE_Y,
    showImageBorder: true,
    imageZoom: DEFAULT_IMAGE_ZOOM,
    imagePanX: DEFAULT_IMAGE_PAN_X,
    imagePanY: DEFAULT_IMAGE_PAN_Y,
    imageNaturalWidth: DEFAULT_NATURAL_WIDTH,
    imageNaturalHeight: DEFAULT_NATURAL_HEIGHT,
  });

  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [initialPos, setInitialPos] = useState({ x: 0, y: 0 });
  
  const svgRef = useRef<SVGSVGElement>(null);
  const t = TRANSLATIONS[language];

  // Load presets on mount
  useEffect(() => {
    try {
        const saved = localStorage.getItem(PRESETS_STORAGE_KEY);
        if (saved) {
            setPresets(JSON.parse(saved));
        }
    } catch (e) {
        console.error("Failed to load presets", e);
    }
  }, []);

  // Save presets when updated
  const savePresetsToStorage = (newPresets: Preset[]) => {
      try {
          localStorage.setItem(PRESETS_STORAGE_KEY, JSON.stringify(newPresets));
          setPresets(newPresets);
      } catch (e) {
          alert(t.storageFull);
          console.error("Storage full", e);
      }
  };

  const handleSavePreset = () => {
      const newPreset: Preset = {
          id: Date.now().toString(),
          timestamp: Date.now(),
          config: { ...config } // Clone current config
      };
      // Prepend to list
      const updated = [newPreset, ...presets];
      savePresetsToStorage(updated);
  };

  const handleLoadPreset = (preset: Preset) => {
      setConfig({ ...preset.config });
  };

  const handleDeletePreset = (id: string) => {
      const updated = presets.filter(p => p.id !== id);
      savePresetsToStorage(updated);
  };

  const handlePointerDown = (e: React.PointerEvent) => {
    setIsDragging(true);
    setDragStart({ x: e.clientX, y: e.clientY });
    if (config.mode === DesignMode.IMAGE) {
      setInitialPos({ x: config.imageX, y: config.imageY });
    } else {
      setInitialPos({ x: config.textX, y: config.textY });
    }
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging || !svgRef.current) return;
    const svgRect = svgRef.current.getBoundingClientRect();
    const scaleFactor = 201 / svgRect.width;
    const dx = (e.clientX - dragStart.x) * scaleFactor;
    const dy = (e.clientY - dragStart.y) * scaleFactor;
    
    if (config.mode === DesignMode.IMAGE) {
      setConfig(prev => ({
        ...prev,
        imageX: initialPos.x + dx,
        imageY: initialPos.y + dy
      }));
    } else {
      setConfig(prev => ({
        ...prev,
        textX: initialPos.x + dx,
        textY: initialPos.y + dy
      }));
    }
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    setIsDragging(false);
    e.currentTarget.releasePointerCapture(e.pointerId);
  };

  const handleWheel = (e: React.WheelEvent) => {
    if (config.mode === DesignMode.IMAGE) {
      // Zoom Frame uniformly with wheel
      const zoomSpeed = 0.001;
      const delta = -e.deltaY * zoomSpeed;
      setConfig(prev => ({
        ...prev,
        imageScaleW: Math.max(0.1, Math.min(2.0, prev.imageScaleW + delta)),
        imageScaleH: Math.max(0.1, Math.min(2.0, prev.imageScaleH + delta))
      }));
    } else {
      // Text zoom
      const zoomSpeed = 0.05;
      const delta = -e.deltaY * zoomSpeed;
      const newSize = Math.max(10, Math.min(200, config.fontSize + delta));
      setConfig(prev => ({
        ...prev,
        fontSize: newSize
      }));
    }
  };

  const handleDownload = () => {
    downloadSvgAsPng('folder-preview-svg', 'jenius-folder-icon');
  };

  return (
    <div className="relative w-full h-screen overflow-hidden text-slate-800 font-sans selection:bg-[#0591DE] selection:text-white bg-white">
      
      {/* Background: Light Liquid Glass MacOS Style */}
      <div className="absolute inset-0 z-0 bg-cover bg-center pointer-events-none"
           style={{
             background: `
               radial-gradient(circle at 10% 20%, rgba(216, 180, 254, 0.3), transparent 40%),
               radial-gradient(circle at 90% 10%, rgba(186, 230, 253, 0.4), transparent 40%),
               radial-gradient(circle at 50% 90%, rgba(253, 164, 175, 0.2), transparent 50%),
               linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)
             `
           }}>
           <div className="absolute inset-0 opacity-40 bg-[url('https://grainy-gradients.vercel.app/noise.svg')]"></div>
      </div>

      {/* Main Layout */}
      <div className="relative z-10 w-full h-full flex flex-col">
        
        {/* Header */}
        <div className="flex-none p-6 md:p-8 flex items-center justify-between z-40">
            <div className="flex items-center gap-3 bg-white/40 backdrop-blur-md px-4 py-2 rounded-2xl border border-white/50 shadow-sm w-fit">
                <div className="w-8 h-8 bg-gradient-to-br from-[#0591DE] to-cyan-400 rounded-lg shadow-inner"></div>
                <div>
                    <h1 className="text-lg font-bold tracking-tight text-slate-800">{t.appTitle}</h1>
                </div>
            </div>

            {/* Language Toggle */}
            <div className="flex items-center gap-1 bg-white/40 backdrop-blur-md p-1 rounded-xl border border-white/50 shadow-sm">
                <button 
                  onClick={() => setLanguage('EN')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${language === 'EN' ? 'bg-white text-[#0591DE] shadow-sm' : 'text-slate-500 hover:text-slate-800'}`}
                >
                  English
                </button>
                <div className="w-px h-4 bg-slate-300 mx-1"></div>
                <button 
                  onClick={() => setLanguage('CN')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${language === 'CN' ? 'bg-white text-[#0591DE] shadow-sm' : 'text-slate-500 hover:text-slate-800'}`}
                >
                  中文
                </button>
            </div>
        </div>

        {/* Workspace: Flexible Area with Controls & Preview */}
        <div className="flex-1 flex flex-col items-center overflow-hidden w-full relative">
            <div className="flex-1 w-full overflow-y-auto flex flex-col md:flex-row items-center justify-center gap-10 px-6 pb-20">
                {/* Folder Preview Section */}
                <div className="flex flex-col items-center gap-12 shrink-0 my-auto">
                    <div className="relative flex-none flex items-center justify-center">
                        <div 
                            className="relative transition-all duration-500 ease-in-out touch-none cursor-move"
                            onPointerDown={handlePointerDown}
                            onPointerMove={handlePointerMove}
                            onPointerUp={handlePointerUp}
                            onPointerLeave={handlePointerUp}
                            onWheel={handleWheel}
                        >
                            {/* Scale container to be responsive but not too small */}
                            <div className="w-[280px] h-[280px] md:w-[420px] md:h-[420px]">
                                <FolderSvg 
                                    ref={svgRef}
                                    id="folder-preview-svg"
                                    mode={config.mode}
                                    color={config.baseColor}
                                    imageSrc={config.imageSrc}
                                    text={config.text}
                                    textColor={config.textColor}
                                    fontSize={config.fontSize}
                                    textX={config.textX}
                                    textY={config.textY}
                                    letterSpacing={config.letterSpacing}
                                    lineHeight={config.lineHeight}
                                    fontWeight={config.fontWeight}
                                    imageScaleW={config.imageScaleW}
                                    imageScaleH={config.imageScaleH}
                                    imageX={config.imageX}
                                    imageY={config.imageY}
                                    showImageBorder={config.showImageBorder}
                                    imageZoom={config.imageZoom}
                                    imagePanX={config.imagePanX}
                                    imagePanY={config.imagePanY}
                                    imageNaturalWidth={config.imageNaturalWidth}
                                    imageNaturalHeight={config.imageNaturalHeight}
                                    className="w-full h-full drop-shadow-2xl select-none pointer-events-none" 
                                />
                            </div>
                        </div>
                        {/* Hint */}
                        <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 text-slate-500 text-[10px] font-medium whitespace-nowrap bg-white/40 px-3 py-1 rounded-full backdrop-blur-sm">
                            {t.dragHint}
                        </div>
                    </div>

                    {/* Download Button Area */}
                    <div className="flex flex-col items-center gap-3 w-full max-w-[280px]">
                        <button 
                        onClick={handleDownload}
                        className="w-full flex items-center justify-center bg-[#0591DE] text-white font-bold py-3.5 rounded-xl hover:bg-[#047bbd] transition-colors shadow-lg shadow-blue-500/20 active:scale-95 transform duration-100 text-sm"
                        >
                        <Download size={18} className="mr-2" />
                        {t.download}
                        </button>
                        <p className="text-[10px] text-slate-500 text-center leading-relaxed font-medium bg-white/40 px-3 py-2 rounded-lg backdrop-blur-sm border border-white/40 shadow-sm">
                        {t.instructions}
                        </p>
                    </div>
                </div>

                {/* Controls Panel */}
                <div className="flex-none w-full max-w-[380px] md:w-[380px] h-fit z-20 my-auto pb-8 md:pb-0">
                    <Controls config={config} setConfig={setConfig} language={language} />
                </div>
            </div>
        </div>

        {/* Preset Bar (Fixed at bottom) */}
        <div className="flex-none z-50 w-full">
            <PresetBar 
                presets={presets} 
                onSave={handleSavePreset} 
                onSelect={handleLoadPreset} 
                onDelete={handleDeletePreset}
                language={language}
            />
        </div>

      </div>
    </div>
  );
};

export default App;
