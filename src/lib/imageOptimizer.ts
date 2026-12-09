export interface OptimizedImageResult {
  file: File;
  originalSize: number;
  optimizedSize: number;
}

/**
 * Compresses and converts raster images to WebP in the browser before upload.
 * Keeps SVG files untouched to preserve vector scalability.
 */
export async function optimizeImageToWebp(
  file: File,
  options: { maxDimension?: number; quality?: number } = {}
): Promise<OptimizedImageResult> {
  const { maxDimension = 1920, quality = 0.82 } = options;

  if (file.type === "image/svg+xml") {
    return { file, originalSize: file.size, optimizedSize: file.size };
  }

  const bitmap = await createImageBitmap(file);
  let { width, height } = bitmap;

  if (width > maxDimension || height > maxDimension) {
    const ratio = Math.min(maxDimension / width, maxDimension / height);
    width = Math.round(width * ratio);
    height = Math.round(height * ratio);
  }

  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext("2d");
  if (!ctx) {
    bitmap.close();
    throw new Error("Could not initialize canvas context for image optimization.");
  }

  ctx.drawImage(bitmap, 0, 0, width, height);
  bitmap.close();

  const blob = await new Promise<Blob | null>((resolve) =>
    canvas.toBlob(resolve, "image/webp", quality)
  );

  if (!blob) {
    throw new Error("Failed to convert image to WebP.");
  }

  const baseName = file.name.replace(/\.[^/.]+$/, "");
  const webpFile = new File([blob], `${baseName}.webp`, { type: "image/webp" });

  return {
    file: webpFile,
    originalSize: file.size,
    optimizedSize: webpFile.size,
  };
}
