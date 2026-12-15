const MAX_SOURCE = 5 * 1024 * 1024;

/** Shrinks a picked photo to a JPEG data URL (480 px edge ≈ 50 KB by default), so several fit in browser storage. */
export async function shrinkPhoto(file, edge = 480) {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, edge / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext('2d').drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();
  return canvas.toDataURL('image/jpeg', 0.85);
}

/** Checks a picked file and shrinks it: `{ photo }` on success, `{ error }` (Vietnamese, for the user) otherwise. */
export async function readPhoto(file, edge) {
  if (!file.type.startsWith('image/')) return { error: 'Chọn tệp ảnh JPG, PNG hoặc WebP.' };
  if (file.size > MAX_SOURCE) return { error: 'Ảnh lớn hơn 5 MB. Chọn ảnh nhỏ hơn.' };
  try {
    return { photo: await shrinkPhoto(file, edge) };
  } catch {
    return { error: 'Không đọc được ảnh này. Thử ảnh khác.' };
  }
}
