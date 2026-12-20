const imageFileTypes = new Set(['image/jpeg', 'image/png', 'image/webp']);

export function checkFile(file) {
  if (file.size > 20 * 1024 * 1024) throw new Error('Scegli un’immagine di massimo 20 MB.');
  if (file.type && !imageFileTypes.has(file.type)) throw new Error('Scegli un’immagine JPEG, PNG o WebP.');
}

export async function prepareImage(file) {
  checkFile(file);
  let bitmap;
  try { bitmap = await createImageBitmap(file); }
  catch { throw new Error('Impossibile leggere l’immagine. Scegli un altro file.'); }
  const canvas = document.createElement('canvas');
  try {
    let scale = Math.min(1, 1600 / Math.max(bitmap.width, bitmap.height));
    for (const quality of [0.86, 0.72, 0.65, 0.60, 0.55]) {
      canvas.width = Math.max(1, Math.round(bitmap.width * scale));
      canvas.height = Math.max(1, Math.round(bitmap.height * scale));
      canvas.getContext('2d').drawImage(bitmap, 0, 0, canvas.width, canvas.height);
      const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/webp', quality));
      if (blob?.size && blob.size <= 650 * 1024) {
        const bytes = new Uint8Array(await blob.arrayBuffer());
        let binary = '';
        for (let offset = 0; offset < bytes.length; offset += 16384) {
          binary += String.fromCharCode(...bytes.subarray(offset, offset + 16384));
        }
        return btoa(binary);
      }
      scale *= 0.72;
    }
  } finally { bitmap.close(); }
  throw new Error('Impossibile ridimensionare l’immagine. Scegli un file più piccolo.');
}
