const DEFAULT_MAX_WIDTH = 800;
const DEFAULT_JPEG_QUALITY = 0.7;

/**
 * Draw an image or video frame onto an offscreen canvas scaled to at most
 * maxWidth px and export as a compressed Base64 JPEG data URL.
 */
export function compressToJpegDataUrl(
  source,
  sourceWidth,
  sourceHeight,
  maxWidth = DEFAULT_MAX_WIDTH,
  quality = DEFAULT_JPEG_QUALITY
) {
  if (!sourceWidth || !sourceHeight) {
    throw new Error('Unable to read image dimensions.');
  }

  const targetWidth = Math.min(sourceWidth, maxWidth);
  const targetHeight = Math.max(
    1,
    Math.round((sourceHeight / sourceWidth) * targetWidth)
  );

  const canvas = document.createElement('canvas');
  canvas.width = targetWidth;
  canvas.height = targetHeight;

  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Canvas 2D context is unavailable.');
  }

  // Fill white background so transparent PNGs convert cleanly to JPEG
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, targetWidth, targetHeight);
  ctx.drawImage(source, 0, 0, targetWidth, targetHeight);

  return canvas.toDataURL('image/jpeg', quality);
}

/**
 * Compress a user-selected image File into a lightweight Base64 JPEG string.
 */
export function compressImageFile(
  file,
  maxWidth = DEFAULT_MAX_WIDTH,
  quality = DEFAULT_JPEG_QUALITY
) {
  if (!file || !file.type.startsWith('image/')) {
    return Promise.reject(new Error('Please select a valid image file.'));
  }

  return new Promise((resolve, reject) => {
    const objectUrl = URL.createObjectURL(file);
    const img = new Image();

    img.onload = () => {
      try {
        const compressed = compressToJpegDataUrl(
          img,
          img.naturalWidth,
          img.naturalHeight,
          maxWidth,
          quality
        );
        resolve(compressed);
      } catch (err) {
        reject(err);
      } finally {
        URL.revokeObjectURL(objectUrl);
      }
    };

    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error('Could not load the selected image.'));
    };

    img.src = objectUrl;
  });
}

/**
 * Capture the current frame from a live <video> element as a compressed JPEG.
 */
export function captureVideoFrame(
  videoElement,
  maxWidth = DEFAULT_MAX_WIDTH,
  quality = DEFAULT_JPEG_QUALITY
) {
  if (!videoElement || !videoElement.videoWidth || !videoElement.videoHeight) {
    throw new Error('Camera feed is not ready yet. Please wait a moment.');
  }

  return compressToJpegDataUrl(
    videoElement,
    videoElement.videoWidth,
    videoElement.videoHeight,
    maxWidth,
    quality
  );
}
