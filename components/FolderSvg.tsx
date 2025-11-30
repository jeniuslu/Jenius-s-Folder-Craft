
import React, { useMemo, forwardRef } from 'react';
import { DesignMode, PLACEHOLDER_BLUE } from '../types';

interface FolderSvgProps {
  id?: string;
  mode: DesignMode;
  color: string;
  imageSrc: string | null;
  text: string;
  textColor: string;
  fontSize: number;
  textX: number;
  textY: number;
  // Text Styling
  letterSpacing?: number;
  lineHeight?: number;
  fontWeight?: string;
  // Frame Properties
  imageScaleW: number;
  imageScaleH: number;
  imageX: number;
  imageY: number;
  showImageBorder?: boolean;
  // Content Properties
  imageZoom?: number;
  imagePanX?: number;
  imagePanY?: number;
  imageNaturalWidth?: number;
  imageNaturalHeight?: number;
  
  className?: string;
}

// Helper to darken/lighten hex color
const adjustColor = (color: string, amount: number) => {
  let c = color;
  let usePound = false;
  if (c[0] === '#') {
    c = c.slice(1);
    usePound = true;
  }
  const num = parseInt(c, 16);
  if (isNaN(num)) return color; // Fallback
  
  let r = (num >> 16) + amount;
  if (r > 255) r = 255; else if (r < 0) r = 0;
  
  let b = ((num >> 8) & 0x00FF) + amount;
  if (b > 255) b = 255; else if (b < 0) b = 0;
  
  let g = (num & 0x0000FF) + amount;
  if (g > 255) g = 255; else if (g < 0) g = 0;
  
  return (usePound ? '#' : '') + (g | (b << 8) | (r << 16)).toString(16).padStart(6, '0');
};

export const FolderSvg = forwardRef<SVGSVGElement, FolderSvgProps>(({
  id = 'folder-svg',
  mode,
  color,
  imageSrc,
  text,
  textColor,
  fontSize,
  textX,
  textY,
  letterSpacing = 0,
  lineHeight = 1.1,
  fontWeight = '700',
  imageScaleW,
  imageScaleH,
  imageX,
  imageY,
  showImageBorder = true,
  imageZoom = 1,
  imagePanX = 0,
  imagePanY = 0,
  imageNaturalWidth = 100,
  imageNaturalHeight = 100,
  className,
}, ref) => {
  // SVG Dimensions
  const width = 201;
  const height = 180;

  // Generate gradient colors
  const gradientBackStart = useMemo(() => adjustColor(color, 20), [color]); 
  const gradientBackEnd = useMemo(() => adjustColor(color, -20), [color]);
  const gradientFrontStart = useMemo(() => adjustColor(color, 10), [color]);
  const gradientFrontEnd = useMemo(() => adjustColor(color, -40), [color]);

  // Unique IDs for definitions to prevent conflicts when multiple SVGs are rendered
  const filterId = `filter_${id}`;
  const paint0Id = `paint0_${id}`;
  const paint1Id = `paint1_${id}`;
  const clipImageId = `clipImage_${id}`;
  const clipFrontId = `clipFront_${id}`;

  // Frame Dimensions (The window)
  const baseImgW = 159;
  const baseImgH = 84;
  const frameW = baseImgW * imageScaleW;
  const frameH = baseImgH * imageScaleH;

  // Frame Coordinates
  const renderX = imageX + (baseImgW - frameW) / 2;
  const renderY = imageY + (baseImgH - frameH) / 2;

  // --- IMAGE CALCULATION LOGIC ---
  const imgRatio = (imageNaturalWidth || 100) / (imageNaturalHeight || 100);
  const frameRatio = frameW / frameH;

  let baseW, baseH;

  if (imgRatio > frameRatio) {
    baseH = frameH;
    baseW = frameH * imgRatio;
  } else {
    baseW = frameW;
    baseH = frameW / imgRatio;
  }

  // Apply Zoom
  const finalW = baseW * imageZoom;
  const finalH = baseH * imageZoom;

  // Calculate Center Position
  const centerX = renderX + frameW / 2;
  const centerY = renderY + frameH / 2;
  
  // Calculate Top-Left position to center the image, then add Pan
  const x = centerX - finalW / 2 + imagePanX;
  const y = centerY - finalH / 2 + imagePanY;

  return (
    <svg
      ref={ref}
      id={id}
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      xmlnsXlink="http://www.w3.org/1999/xlink"
      className={className}
      preserveAspectRatio="xMidYMid meet"
    >
      <defs>
        <filter id={filterId} x="3" y="43" width="194" height="132.283" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
          <feFlood floodOpacity="0" result="BackgroundImageFix"/>
          <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/>
          <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
          <feOffset dy="1.2832"/>
          <feGaussianBlur stdDeviation="0.641602"/>
          <feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1"/>
          <feColorMatrix type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.2 0"/>
          <feBlend mode="normal" in2="shape" result="effect1_innerShadow"/>
        </filter>
        
        <linearGradient id={paint0Id} x1="100" y1="11.0225" x2="100" y2="183.926" gradientUnits="userSpaceOnUse">
          <stop stopColor={gradientBackStart}/>
          <stop offset="1" stopColor={gradientBackEnd}/> 
        </linearGradient>
        
        <linearGradient id={paint1Id} x1="100" y1="43" x2="100" y2="174" gradientUnits="userSpaceOnUse">
          <stop stopColor={gradientFrontStart}/>
          <stop offset="1" stopColor={gradientFrontEnd}/>
        </linearGradient>
        
        {/* Clip path defines the visible "Frame" or "Window" */}
        <clipPath id={clipImageId}>
             <rect x={renderX} y={renderY} width={frameW} height={frameH} rx="0" ry="0" />
        </clipPath>

        <clipPath id={clipFrontId}>
            <rect x="3" y="43" width="194" height="131" rx="15.3984" />
        </clipPath>
      </defs>

      {/* Back Body */}
      <path d="M26.7753 174.022H173.225C181.547 174.022 185.708 174.022 188.887 172.403C191.683 170.979 193.956 168.706 195.38 165.911C197 162.733 197 158.573 197 150.253V50.0599C197 41.74 197 37.58 195.38 34.4022C193.956 31.6069 191.683 29.3343 188.887 27.91C185.708 26.2908 181.547 26.2908 173.225 26.2908H92.8798C88.4426 26.2908 82.767 25.8782 77.1947 21.6484C71.6223 17.4187 76.3691 21.0294 70.4872 16.4902C64.6053 11.9509 61.6058 11.0225 56.4532 11.0225H26.7753C18.4532 11.0225 14.2921 11.0225 11.1135 12.6416C8.31746 14.0659 6.04423 16.3385 4.6196 19.1338C3 22.3116 3 26.4716 3 34.7916V150.253C3 158.573 3 162.733 4.6196 165.911C6.04423 168.706 8.31746 170.979 11.1135 172.403C14.2921 174.022 18.4532 174.022 26.7753 174.022Z" fill={`url(#${paint0Id})`}/>
      
      {/* Front Flap */}
      <g filter={`url(#${filterId})`}>
        <rect x="3" y="43" width="194" height="131" rx="15.3984" fill={`url(#${paint1Id})`}/>
      </g>
      
      {/* Content Group */}
      <g clipPath={`url(#${clipFrontId})`}>
        {mode === DesignMode.IMAGE && (
            <>
                {imageSrc ? (
                    <image 
                    x={x} 
                    y={y} 
                    width={finalW} 
                    height={finalH} 
                    href={imageSrc} 
                    preserveAspectRatio="none"
                    clipPath={`url(#${clipImageId})`}
                    />
                ) : (
                    <rect x={renderX} y={renderY} width={frameW} height={frameH} fill={PLACEHOLDER_BLUE}/>
                )}
                
                {/* Border around the Frame */}
                {showImageBorder && (
                  <rect x={renderX} y={renderY} width={frameW} height={frameH} fill="none" stroke="white" strokeWidth="3"/>
                )}
            </>
        )}

        {mode === DesignMode.TEXT && (
                <text
                x={textX} 
                y={textY} 
                fill={textColor}
                fontSize={fontSize}
                fontFamily="'Inter', -apple-system, BlinkMacSystemFont, sans-serif"
                fontWeight={fontWeight}
                letterSpacing={letterSpacing}
                textAnchor="middle"
                dominantBaseline="middle"
                style={{ textShadow: 'none' }}
                >
                {text.split('\n').map((line, index) => (
                    <tspan 
                        key={index} 
                        x={textX} 
                        dy={index === 0 ? 0 : fontSize * lineHeight}
                    >
                        {line}
                    </tspan>
                ))}
                </text>
        )}
      </g>
    </svg>
  );
});

FolderSvg.displayName = 'FolderSvg';
