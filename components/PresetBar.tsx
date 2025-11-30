
import React from 'react';
import { Plus, X, Image as ImageIcon, Type, Trash2 } from 'lucide-react';
import { FolderConfig, Preset, DesignMode, TRANSLATIONS, Language } from '../types';
import { FolderSvg } from './FolderSvg';

interface PresetBarProps {
  presets: Preset[];
  onSave: () => void;
  onSelect: (preset: Preset) => void;
  onDelete: (id: string) => void;
  language: Language;
}

export const PresetBar: React.FC<PresetBarProps> = ({
  presets,
  onSave,
  onSelect,
  onDelete,
  language
}) => {
  const t = TRANSLATIONS[language];

  return (
    <div className="w-full max-w-4xl mx-auto px-4 pb-4">
      <div className="bg-white/60 backdrop-blur-xl border border-white/50 rounded-2xl p-3 shadow-2xl flex items-center gap-4 h-24">
        
        {/* Save Button */}
        <button
          onClick={onSave}
          className="flex-none flex flex-col items-center justify-center gap-1.5 w-16 h-16 rounded-xl bg-white/50 border border-white/60 hover:bg-[#0591DE] hover:text-white hover:border-[#0591DE] transition-all group shadow-sm active:scale-95"
          title={t.savePreset}
        >
          <div className="w-6 h-6 rounded-full bg-slate-200 group-hover:bg-white/20 flex items-center justify-center transition-colors">
             <Plus size={14} className="text-slate-600 group-hover:text-white" />
          </div>
          <span className="text-[9px] font-bold uppercase tracking-wide">{t.save}</span>
        </button>

        {/* Divider */}
        <div className="w-px h-10 bg-slate-300/50"></div>

        {/* Horizontal Scroll List */}
        <div className="flex-1 overflow-x-auto flex items-center gap-3 h-full px-1 scrollbar-hide">
            {presets.length === 0 && (
                <div className="flex items-center justify-center w-full text-slate-400 text-xs italic">
                    {t.noPresets}
                </div>
            )}
            
            {presets.map((preset) => {
                // Destructure config to handle mismatch between FolderConfig.baseColor and FolderSvgProps.color
                // and avoid passing extra 'baseColor' prop to FolderSvg
                const { baseColor, ...otherConfig } = preset.config;
                
                return (
                <div key={preset.id} className="relative group flex-none py-1">
                    <button
                        onClick={() => onSelect(preset)}
                        className="relative w-16 h-16 rounded-xl bg-slate-50 border border-slate-200 hover:border-[#0591DE] hover:ring-2 hover:ring-[#0591DE]/20 transition-all overflow-hidden shadow-sm active:scale-95 flex items-center justify-center"
                    >
                         {/* Thumbnail Preview */}
                         <div className="w-full h-full transform scale-[0.3] origin-top-left translate-x-3 translate-y-3 pointer-events-none select-none">
                            <FolderSvg {...otherConfig} color={baseColor} id={`preset-${preset.id}`} />
                         </div>
                    </button>
                    
                    {/* Mode Badge */}
                    <div className="absolute -top-0 -right-0 w-4 h-4 rounded-full bg-white shadow-md border border-slate-100 flex items-center justify-center pointer-events-none z-10">
                        {preset.config.mode === DesignMode.IMAGE ? (
                            <ImageIcon size={9} className="text-[#0591DE]" />
                        ) : (
                            <Type size={9} className="text-[#0591DE]" />
                        )}
                    </div>

                    {/* Delete Button (visible on hover) */}
                    <button
                        onClick={(e) => { e.stopPropagation(); onDelete(preset.id); }}
                        className="absolute -top-1 -left-1 w-5 h-5 rounded-full bg-red-500 text-white opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center shadow-md hover:bg-red-600 z-20"
                        title={t.delete}
                    >
                        <X size={12} />
                    </button>
                </div>
                );
            })}
        </div>
      </div>
    </div>
  );
};
