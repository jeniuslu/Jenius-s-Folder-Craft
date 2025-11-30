
export const fileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = (error) => reject(error);
  });
};

export const getImageData = (file: File): Promise<{ base64: string; width: number; height: number }> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      const base64 = reader.result as string;
      const img = new Image();
      img.onload = () => {
        resolve({ base64, width: img.width, height: img.height });
      };
      img.onerror = reject;
      img.src = base64;
    };
    reader.onerror = reject;
  });
};

export const downloadSvgAsPng = (svgId: string, fileName: string) => {
  const svgElement = document.getElementById(svgId);
  if (!svgElement) return;

  const serializer = new XMLSerializer();
  const svgString = serializer.serializeToString(svgElement);
  
  // Create a canvas
  const canvas = document.createElement('canvas');
  // High resolution for MacOS icons (typically 1024x1024)
  const size = 1024;
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  
  if (!ctx) return;

  const img = new Image();
  // SVG data URL
  const svgBlob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(svgBlob);

  img.onload = () => {
    ctx.clearRect(0, 0, size, size);
    
    // Calculate scale to fit nicely in 1024x1024
    // The SVG viewbox is 201x180
    const svgW = 201;
    const svgH = 180;
    // We scale to fit, leaving a small margin if needed, or fill largest dimension
    const scale = Math.min(size / svgW, size / svgH);
    
    const drawW = svgW * scale;
    const drawH = svgH * scale;
    const x = (size - drawW) / 2;
    const y = (size - drawH) / 2;

    ctx.drawImage(img, x, y, drawW, drawH);
    
    // Trigger download
    const pngUrl = canvas.toDataURL('image/png');
    const downloadLink = document.createElement('a');
    downloadLink.href = pngUrl;
    downloadLink.download = `${fileName}.png`;
    document.body.appendChild(downloadLink);
    downloadLink.click();
    document.body.removeChild(downloadLink);
    URL.revokeObjectURL(url);
  };

  img.src = url;
};
