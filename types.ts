
export enum DesignMode {
  IMAGE = 'IMAGE',
  TEXT = 'TEXT'
}

export interface FolderConfig {
  mode: DesignMode;
  baseColor: string;
  imageSrc: string | null;
  text: string;
  textColor: string;
  fontSize: number;
  textX: number;
  textY: number;
  // Text Styling
  letterSpacing: number;
  lineHeight: number;
  fontWeight: string;
  // Frame (Container) properties
  imageScaleW: number;
  imageScaleH: number;
  imageX: number;
  imageY: number;
  showImageBorder: boolean;
  // Inner Image (Content) properties
  imageZoom: number;
  imagePanX: number;
  imagePanY: number;
  imageNaturalWidth: number;
  imageNaturalHeight: number;
}

export interface Preset {
  id: string;
  timestamp: number;
  config: FolderConfig;
}

export type Language = 'EN' | 'CN';

export const TRANSLATIONS = {
  EN: {
    appTitle: "Jenius's Folder Craft",
    dragHint: "Drag to move folder • Scroll to resize",
    download: "Download",
    instructions: "Use Cmd+I on a folder, select icon, Cmd+V.",
    design: "Design",
    designDesc: "Customize your MacOS folder icon.",
    image: "Image",
    text: "Text",
    folderColor: "Folder Color",
    custom: "Custom",
    customImage: "Custom Image",
    clickToUpload: "Click to Upload",
    change: "Change",
    remove: "Remove",
    border: "Border",
    cropPan: "Crop & Pan",
    zoom: "Zoom",
    panX: "Pan X",
    panY: "Pan Y",
    frame: "Frame",
    width: "Width",
    height: "Height",
    posX: "Pos X",
    posY: "Pos Y",
    labelText: "Label Text",
    enterText: "Enter text...",
    textColor: "Text Color",
    typography: "Typography",
    weight: "Weight",
    spacing: "Spacing",
    lineHeight: "Line Height",
    position: "Position",
    size: "Size",
    reset: "Double-click to reset",
    presets: "Presets",
    savePreset: "Save Preset",
    save: "Save",
    noPresets: "No saved presets",
    presetSaved: "Preset saved!",
    storageFull: "Storage full. Delete some presets.",
    delete: "Delete"
  },
  CN: {
    appTitle: "Jenius's Folder Craft",
    dragHint: "拖动移动文件夹 • 滚动缩放",
    download: "下载图标",
    instructions: "选中文件夹按 Cmd+I，选中图标，按 Cmd+V 粘贴。",
    design: "设计",
    designDesc: "自定义您的 MacOS 文件夹图标。",
    image: "图片",
    text: "文字",
    folderColor: "文件夹颜色",
    custom: "自定义",
    customImage: "自定义图片",
    clickToUpload: "点击上传",
    change: "更换",
    remove: "移除",
    border: "描边",
    cropPan: "裁剪与平移",
    zoom: "缩放",
    panX: "水平平移",
    panY: "垂直平移",
    frame: "外框",
    width: "宽度",
    height: "高度",
    posX: "水平位置",
    posY: "垂直位置",
    labelText: "标签文字",
    enterText: "输入文字...",
    textColor: "文字颜色",
    typography: "排版设置",
    weight: "字重",
    spacing: "字间距",
    lineHeight: "行高",
    position: "位置与尺寸",
    size: "尺寸",
    reset: "双击重置",
    presets: "预设",
    savePreset: "保存预设",
    save: "保存",
    noPresets: "暂无保存的预设",
    presetSaved: "预设已保存！",
    storageFull: "存储空间已满，请删除部分预设。",
    delete: "删除"
  }
};

export const DEFAULT_FOLDER_COLOR = '#1c1c1e'; // Default black/dark gray
export const DEFAULT_TEXT_COLOR = '#FFFFFF';
export const PLACEHOLDER_BLUE = '#0591DE'; // The reference color from the prompt

// Presets
export const COLOR_PRESETS = [
  '#1c1c1e', // Black
  '#ffffff', // White
  '#0591DE', // MacOS Blue
  '#A063F7', // Purple
  '#FF5F57', // Red
  '#FEBC2E', // Yellow
  '#28C840', // Green
];

// Text positioning defaults
export const DEFAULT_FONT_SIZE = 60;
export const DEFAULT_TEXT_X = 100.5; // Center of SVG width (approx)
export const DEFAULT_TEXT_Y = 105;   // Center of Folder face area (approx)
export const DEFAULT_LETTER_SPACING = 0;
export const DEFAULT_LINE_HEIGHT = 1.1;
export const DEFAULT_FONT_WEIGHT = '700';

// Image positioning defaults
export const DEFAULT_IMAGE_SCALE_W = 1;
export const DEFAULT_IMAGE_SCALE_H = 1;
export const DEFAULT_IMAGE_X = 21;
export const DEFAULT_IMAGE_Y = 57.5;

// Inner Image defaults
export const DEFAULT_IMAGE_ZOOM = 1;
export const DEFAULT_IMAGE_PAN_X = 0;
export const DEFAULT_IMAGE_PAN_Y = 0;
export const DEFAULT_NATURAL_WIDTH = 100;
export const DEFAULT_NATURAL_HEIGHT = 100;
