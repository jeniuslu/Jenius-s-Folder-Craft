
import React from 'react';
import { Upload, Type, Image as ImageIcon, Move, Type as TypeIcon, Maximize, Palette, Square, Scan, ArrowLeftRight, ArrowUpDown, AlignLeft, AlignJustify, CaseSensitive } from 'lucide-react';
import { 
  DesignMode, 
  FolderConfig, 
  Language,
  TRANSLATIONS,
  DEFAULT_FONT_SIZE, 
  DEFAULT_TEXT_X, 
  DEFAULT_TEXT_Y, 
  DEFAULT_LETTER_SPACING,
  DEFAULT_LINE_HEIGHT,
  DEFAULT_IMAGE_SCALE_W, 
  DEFAULT_IMAGE_SCALE_H,
  DEFAULT_IMAGE_X, 
  DEFAULT_IMAGE_Y, 
  COLOR_PRESETS, 
  DEFAULT_IMAGE_ZOOM, 
  DEFAULT_IMAGE_PAN_X, 
  DEFAULT_IMAGE_PAN_Y 
} from '../types';
import { getImageData } from '../utils/imageUtils';

interface ControlsProps {
  config: FolderConfig;
  setConfig: React.Dispatch<React.SetStateAction<FolderConfig>>;
  language: Language;
}

const SliderControl: React.FC<{
  label: React.ReactNode;
  value: number;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onReset: () => void;
  min: number;
  max: number;
  step?: number;
  resetTitle?: string;
}> = ({ label, value, onChange, onReset, min, max, step = 1, resetTitle }) => (
  <div className="space-y-2">
    <div className="flex justify-between items-center group">
       <label 
         className="text-[11px] font-bold text-slate-500 uppercase flex items-center gap-1 cursor-pointer select-none group-hover:text-[#0591DE] transition-colors tracking-wide"
         onDoubleClick={onReset}
         title={resetTitle}
       >
         {label}
       </label>
       <span className="text-[10px] text-slate-400 font-mono bg-slate-100 px-1.5 py-0.5 rounded">{value.toFixed(1)}</span>
    </div>
    <input 
      type="range" min={min} max={max} step={step}
      value={value} 
      onChange={onChange}
      onDoubleClick={onReset}
      className="w-full h-1 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#0591DE] hover:accent-blue-400 focus:outline-none"
    />
  </div>
);


export const Controls: React.FC<ControlsProps> = ({ config, setConfig, language }) => {
  const t = TRANSLATIONS[language];

  const handleModeChange = (mode: DesignMode) => {
    setConfig(prev => ({ ...prev, mode }));
  };

  const handleColorChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setConfig(prev => ({ ...prev, baseColor: e.target.value }));
  };

  const handleTextColorChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setConfig(prev => ({ ...prev, textColor: e.target.value }));
  };

  const handleTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setConfig(prev => ({ ...prev, text: e.target.value }));
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      try {
        const { base64, width, height } = await getImageData(e.target.files[0]);
        setConfig(prev => ({ 
            ...prev, 
            imageSrc: base64,
            imageNaturalWidth: width,
            imageNaturalHeight: height,
            // Reset pan/zoom on new image upload
            imageZoom: DEFAULT_IMAGE_ZOOM,
            imagePanX: DEFAULT_IMAGE_PAN_X,
            imagePanY: DEFAULT_IMAGE_PAN_Y
        }));
      } catch (err) {
        console.error("Failed to process image", err);
      }
    }
  };

  const fontWeights = [
    { label: 'Light', value: '300' },
    { label: 'Regular', value: '400' },
    { label: 'Medium', value: '500' },
    { label: 'Bold', value: '700' },
  ];

  return (
    <div className="flex flex-col w-full bg-white/60 backdrop-blur-xl border border-white/50 rounded-3xl p-6 space-y-6 shadow-2xl transition-all ring-1 ring-black/5">
      
      {/* Header */}
      <div className="border-b border-slate-200/60 pb-4">
        <h2 className="text-xl font-bold text-slate-800 mb-1 tracking-tight">{t.design}</h2>
        <p className="text-xs text-slate-500">{t.designDesc}</p>
      </div>

      {/* Mode Switcher */}
      <div className="flex bg-slate-100/80 p-1.5 rounded-xl border border-white/20 shadow-inner">
        <button
          onClick={() => handleModeChange(DesignMode.IMAGE)}
          className={`flex-1 flex items-center justify-center py-2 rounded-lg text-xs font-semibold transition-all duration-200 ${
            config.mode === DesignMode.IMAGE 
              ? 'bg-white text-[#0591DE] shadow-sm' 
              : 'text-slate-400 hover:text-slate-600 hover:bg-black/5'
          }`}
        >
          <ImageIcon size={14} className="mr-1.5" />
          {t.image}
        </button>
        <button
          onClick={() => handleModeChange(DesignMode.TEXT)}
          className={`flex-1 flex items-center justify-center py-2 rounded-lg text-xs font-semibold transition-all duration-200 ${
            config.mode === DesignMode.TEXT 
              ? 'bg-white text-[#0591DE] shadow-sm' 
              : 'text-slate-400 hover:text-slate-600 hover:bg-black/5'
          }`}
        >
          <Type size={14} className="mr-1.5" />
          {t.text}
        </button>
      </div>

      <div className="space-y-6">
        {/* Color Picker Section */}
        <div className="space-y-3">
          <label className="text-[11px] font-bold uppercase text-slate-500 tracking-wider flex items-center gap-2">
            {t.folderColor}
          </label>
          
          {/* Presets */}
          <div className="flex flex-wrap gap-2 mb-2">
            {COLOR_PRESETS.map((color) => (
              <button
                key={color}
                onClick={() => setConfig(p => ({...p, baseColor: color}))}
                className={`w-6 h-6 rounded-full border border-black/10 shadow-sm transition-transform hover:scale-110 focus:outline-none focus:ring-2 focus:ring-blue-400/50 ${config.baseColor.toLowerCase() === color.toLowerCase() ? 'ring-2 ring-blue-500 scale-110' : ''}`}
                style={{ backgroundColor: color }}
                title={color}
              />
            ))}
          </div>

          {/* Full Custom Picker Area */}
          <div className="relative group overflow-hidden rounded-xl bg-slate-50 border border-slate-200 hover:bg-slate-100 transition-colors cursor-pointer shadow-sm">
             <input 
                  type="color" 
                  value={config.baseColor} 
                  onChange={handleColorChange}
                  className="absolute inset-0 w-[150%] h-[150%] -left-[25%] -top-[25%] opacity-0 cursor-pointer z-10"
              />
             <div className="flex items-center justify-between p-3 pointer-events-none">
                 <div className="flex items-center gap-3">
                    <div 
                        className="w-8 h-8 rounded-full border border-black/10 shadow-sm"
                        style={{ backgroundColor: config.baseColor }}
                    ></div>
                    <div className="flex flex-col">
                        <span className="text-xs font-bold text-slate-700">{t.custom}</span>
                    </div>
                 </div>
                 <div className="flex items-center gap-2">
                    <span className="text-xs font-mono text-slate-500 uppercase">{config.baseColor}</span>
                    <Palette size={14} className="text-slate-400" />
                 </div>
             </div>
          </div>
        </div>

        {/* IMAGE MODE CONTROLS */}
        {config.mode === DesignMode.IMAGE ? (
           <div className="space-y-4 animate-fade-in">
             <div className="space-y-3">
                <label className="text-[11px] font-bold uppercase text-slate-500 tracking-wider">
                    {t.customImage}
                </label>
                <div className="relative group w-full h-28 border border-dashed border-slate-300 rounded-xl flex flex-col items-center justify-center cursor-pointer hover:border-[#0591DE] hover:bg-blue-50/50 transition-colors overflow-hidden bg-slate-50/50">
                    <input 
                    type="file" 
                    accept="image/*" 
                    onChange={handleImageUpload} 
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                    />
                    {config.imageSrc ? (
                    <>
                        <img src={config.imageSrc} alt="Preview" className="h-full w-full object-cover opacity-80 group-hover:opacity-60 transition-opacity" />
                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/10 backdrop-blur-sm">
                             <p className="text-xs font-medium text-white drop-shadow-md">{t.change}</p>
                        </div>
                    </>
                    ) : (
                    <>
                        <Upload size={20} className="text-slate-400 mb-2 group-hover:text-[#0591DE]" />
                        <span className="text-[10px] text-slate-400 group-hover:text-slate-600">{t.clickToUpload}</span>
                    </>
                    )}
                </div>
                {config.imageSrc && (
                <button 
                    onClick={() => setConfig(p => ({...p, imageSrc: null}))}
                    className="text-[10px] text-red-400 hover:text-red-500 w-full text-right font-medium"
                >
                    {t.remove}
                </button>
                )}
             </div>

             {/* Border Toggle */}
             <div className="flex items-center justify-between border-t border-slate-200/60 pt-4">
               <label className="text-[11px] font-bold uppercase text-slate-500 tracking-wider flex items-center gap-1.5 cursor-pointer">
                 <Square size={12} />
                 {t.border}
               </label>
               <label className="relative inline-flex items-center cursor-pointer">
                  <input 
                    type="checkbox" 
                    checked={config.showImageBorder} 
                    onChange={(e) => setConfig(p => ({...p, showImageBorder: e.target.checked}))} 
                    className="sr-only peer"
                  />
                  <div className="w-9 h-5 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-[#0591DE]"></div>
                </label>
             </div>
            
            {/* Inner Image Controls (New Feature) */}
             <div className="space-y-4 pt-4 border-t border-slate-200/60">
                <div className="flex items-center gap-2 mb-2">
                    <Scan size={12} className="text-slate-500"/>
                    <label className="text-[11px] font-bold uppercase text-slate-500 tracking-wider">
                      {t.cropPan}
                    </label>
                </div>
                
                 <SliderControl 
                  label={<><Maximize size={10} className="rotate-45"/> {t.zoom}</>}
                  value={config.imageZoom}
                  min={0.1} max={5.0} step={0.05}
                  onChange={(e) => setConfig(p => ({...p, imageZoom: Number(e.target.value)}))}
                  onReset={() => setConfig(p => ({...p, imageZoom: DEFAULT_IMAGE_ZOOM}))}
                  resetTitle={t.reset}
                />

                <div className="grid grid-cols-2 gap-4">
                     <SliderControl 
                      label={<><ArrowLeftRight size={10}/> {t.panX}</>}
                      value={config.imagePanX}
                      min={-100} max={100}
                      onChange={(e) => setConfig(p => ({...p, imagePanX: Number(e.target.value)}))}
                      onReset={() => setConfig(p => ({...p, imagePanX: DEFAULT_IMAGE_PAN_X}))}
                      resetTitle={t.reset}
                    />
                     <SliderControl 
                      label={<><ArrowUpDown size={10}/> {t.panY}</>}
                      value={config.imagePanY}
                      min={-100} max={100}
                      onChange={(e) => setConfig(p => ({...p, imagePanY: Number(e.target.value)}))}
                      onReset={() => setConfig(p => ({...p, imagePanY: DEFAULT_IMAGE_PAN_Y}))}
                      resetTitle={t.reset}
                    />
                </div>
             </div>

             {/* Frame Size and Position Controls */}
             <div className="space-y-4 pt-4 border-t border-slate-200/60">
                <div className="flex items-center gap-2 mb-2">
                    <Move size={12} className="text-slate-500"/>
                    <label className="text-[11px] font-bold uppercase text-slate-500 tracking-wider">
                      {t.frame}
                    </label>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <SliderControl 
                      label={<><Maximize size={10}/> {t.width}</>}
                      value={config.imageScaleW}
                      min={0.2} max={2.0} step={0.01}
                      onChange={(e) => setConfig(p => ({...p, imageScaleW: Number(e.target.value)}))}
                      onReset={() => setConfig(p => ({...p, imageScaleW: DEFAULT_IMAGE_SCALE_W}))}
                      resetTitle={t.reset}
                    />
                     <SliderControl 
                      label={<><Maximize size={10} className="rotate-90"/> {t.height}</>}
                      value={config.imageScaleH}
                      min={0.2} max={2.0} step={0.01}
                      onChange={(e) => setConfig(p => ({...p, imageScaleH: Number(e.target.value)}))}
                      onReset={() => setConfig(p => ({...p, imageScaleH: DEFAULT_IMAGE_SCALE_H}))}
                      resetTitle={t.reset}
                    />
                </div>
                
                <SliderControl 
                  label={<><Move size={10}/> {t.posX}</>}
                  value={config.imageX}
                  min={-100} max={300}
                  onChange={(e) => setConfig(p => ({...p, imageX: Number(e.target.value)}))}
                  onReset={() => setConfig(p => ({...p, imageX: DEFAULT_IMAGE_X}))}
                  resetTitle={t.reset}
                />
                
                <SliderControl 
                  label={<><Move size={10} className="rotate-90"/> {t.posY}</>}
                  value={config.imageY}
                  min={-50} max={250}
                  onChange={(e) => setConfig(p => ({...p, imageY: Number(e.target.value)}))}
                  onReset={() => setConfig(p => ({...p, imageY: DEFAULT_IMAGE_Y}))}
                  resetTitle={t.reset}
                />
             </div>
           </div>
        ) : (
           /* TEXT MODE CONTROLS */
           <div className="space-y-5 animate-fade-in">
             <div className="space-y-2">
                <label className="text-[11px] font-bold uppercase text-slate-500 tracking-wider">
                    {t.labelText}
                </label>
                <textarea
                  value={config.text}
                  onChange={handleTextChange}
                  placeholder={t.enterText}
                  rows={2}
                  className="w-full bg-slate-50 border border-slate-300 rounded-lg px-4 py-2.5 text-slate-800 placeholder-slate-400 focus:ring-2 focus:ring-[#0591DE]/20 focus:border-[#0591DE] focus:outline-none transition-all text-sm shadow-sm resize-none"
                />
             </div>
             
             <div className="space-y-2">
                <label className="text-[11px] font-bold uppercase text-slate-500 tracking-wider">
                    {t.textColor}
                </label>
                <div className="relative group overflow-hidden rounded-xl bg-slate-50 border border-slate-300 hover:bg-slate-100 transition-colors cursor-pointer h-12 shadow-sm">
                     <input 
                          type="color" 
                          value={config.textColor} 
                          onChange={handleTextColorChange}
                          className="absolute inset-0 w-[150%] h-[150%] -left-[25%] -top-[25%] opacity-0 cursor-pointer z-10"
                      />
                     <div className="absolute inset-0 flex items-center px-3 pointer-events-none gap-3">
                        <div 
                            className="w-6 h-6 rounded-full border border-black/10 shadow-inner"
                            style={{ backgroundColor: config.textColor }}
                        ></div>
                        <span className="text-xs font-mono text-slate-600 uppercase">{config.textColor}</span>
                     </div>
                </div>
             </div>

             {/* Typography Settings */}
             <div className="space-y-4 pt-2 border-t border-slate-200/60">
                <div className="flex items-center gap-2 mb-2">
                    <CaseSensitive size={12} className="text-slate-500"/>
                    <label className="text-[11px] font-bold uppercase text-slate-500 tracking-wider">
                      {t.typography}
                    </label>
                </div>

                {/* Font Weight Selector */}
                <div className="space-y-2">
                   <label className="text-[11px] font-bold text-slate-500 uppercase flex items-center gap-1">
                      {t.weight}
                   </label>
                   <div className="flex bg-slate-100 p-1 rounded-lg">
                      {fontWeights.map((w) => (
                        <button
                          key={w.value}
                          onClick={() => setConfig(prev => ({ ...prev, fontWeight: w.value }))}
                          className={`flex-1 py-1.5 text-[10px] font-medium rounded-md transition-all ${
                             config.fontWeight === w.value 
                             ? 'bg-white text-[#0591DE] shadow-sm font-bold' 
                             : 'text-slate-500 hover:text-slate-700'
                          }`}
                        >
                          {w.label}
                        </button>
                      ))}
                   </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <SliderControl 
                    label={<><AlignJustify size={10} className="rotate-90"/> {t.spacing}</>}
                    value={config.letterSpacing}
                    min={-10} max={50}
                    onChange={(e) => setConfig(p => ({...p, letterSpacing: Number(e.target.value)}))}
                    onReset={() => setConfig(p => ({...p, letterSpacing: DEFAULT_LETTER_SPACING}))}
                    resetTitle={t.reset}
                  />
                  
                  <SliderControl 
                    label={<><AlignJustify size={10}/> {t.lineHeight}</>}
                    value={config.lineHeight}
                    min={0.8} max={3.0} step={0.1}
                    onChange={(e) => setConfig(p => ({...p, lineHeight: Number(e.target.value)}))}
                    onReset={() => setConfig(p => ({...p, lineHeight: DEFAULT_LINE_HEIGHT}))}
                    resetTitle={t.reset}
                  />
                </div>
             </div>

             {/* Text Size and Position Controls */}
             <div className="space-y-4 pt-2 border-t border-slate-200/60">
                <div className="flex items-center gap-2 mb-2">
                    <Move size={12} className="text-slate-500"/>
                    <label className="text-[11px] font-bold uppercase text-slate-500 tracking-wider">
                      {t.position}
                    </label>
                </div>

                <SliderControl 
                  label={<><TypeIcon size={10}/> {t.size}</>}
                  value={config.fontSize}
                  min={10} max={150}
                  onChange={(e) => setConfig(p => ({...p, fontSize: Number(e.target.value)}))}
                  onReset={() => setConfig(p => ({...p, fontSize: DEFAULT_FONT_SIZE}))}
                  resetTitle={t.reset}
                />
                
                <SliderControl 
                  label={<><Move size={10}/> {t.posX}</>}
                  value={config.textX}
                  min={0} max={200}
                  onChange={(e) => setConfig(p => ({...p, textX: Number(e.target.value)}))}
                  onReset={() => setConfig(p => ({...p, textX: DEFAULT_TEXT_X}))}
                  resetTitle={t.reset}
                />
                
                <SliderControl 
                  label={<><Move size={10} className="rotate-90"/> {t.posY}</>}
                  value={config.textY}
                  min={0} max={180}
                  onChange={(e) => setConfig(p => ({...p, textY: Number(e.target.value)}))}
                  onReset={() => setConfig(p => ({...p, textY: DEFAULT_TEXT_Y}))}
                  resetTitle={t.reset}
                />
             </div>
           </div>
        )}
      </div>

    </div>
  );
};
