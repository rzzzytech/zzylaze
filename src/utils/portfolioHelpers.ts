import { CustomMediaMap, PortfolioProject, ProjectMediaItem, TrackFilter } from '../types/portfolio';

export const STORAGE_KEY = 'mrm_dark_portfolio_assets_v2';
export const VALID_TRACK_HASHES: TrackFilter[] = ['all', 'ded', '3d', 'graphic'];

export function loadCustomMediaFromStorage(): CustomMediaMap {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return typeof parsed === 'object' && parsed !== null ? parsed : {};
  } catch {
    return {};
  }
}

export function persistCustomMedia(map: CustomMediaMap): boolean {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(map));
    return true;
  } catch {
    return false;
  }
}

export function getMediaForProject(
  project: PortfolioProject,
  customMedia: CustomMediaMap
): ProjectMediaItem[] {
  const custom = customMedia[project.id];
  if (Array.isArray(custom) && custom.length > 0) {
    return custom;
  }
  return project.media;
}

export function getTotalCustomItemsCount(customMedia: CustomMediaMap): number {
  return Object.values(customMedia).reduce(
    (sum, arr) => sum + (Array.isArray(arr) ? arr.length : 0),
    0
  );
}

export function isSafeImageSrc(url: string): boolean {
  const trimmed = String(url || '').trim();
  if (!trimmed) return false;
  if (/^(javascript|vbscript):/i.test(trimmed)) return false;
  if (/^data:/i.test(trimmed) && !/^data:image\/(png|jpeg|jpg|webp|gif);base64,/i.test(trimmed)) {
    return false;
  }
  return true;
}

export function getTrackFromHash(hash: string): TrackFilter | null {
  const cleaned = hash.replace(/^#/, '').toLowerCase().trim() as TrackFilter;
  return VALID_TRACK_HASHES.includes(cleaned) ? cleaned : null;
}

export async function copyTextSafe(text: string): Promise<boolean> {
  if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback below for restricted contexts
    }
  }

  const temp = document.createElement('textarea');
  temp.value = text;
  temp.setAttribute('readonly', '');
  temp.style.position = 'fixed';
  temp.style.opacity = '0';
  document.body.appendChild(temp);
  temp.select();
  let ok = false;
  try {
    ok = document.execCommand('copy');
  } catch {
    ok = false;
  }
  document.body.removeChild(temp);
  return ok;
}

export function compressImageFile(
  file: File,
  maxDimension = 1400,
  quality = 0.84
): Promise<ProjectMediaItem | null> {
  return new Promise((resolve) => {
    const cleanCaption = file.name.replace(/\.[^/.]+$/, '').replace(/[-_]+/g, ' ');

    if (file.type === 'image/gif' || file.size < 180 * 1024) {
      const reader = new FileReader();
      reader.onload = () => {
        resolve({
          id: `local-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          src: typeof reader.result === 'string' ? reader.result : '',
          caption: cleanCaption,
        });
      };
      reader.onerror = () => resolve(null);
      reader.readAsDataURL(file);
      return;
    }

    const objectUrl = URL.createObjectURL(file);
    const img = new Image();

    img.onload = () => {
      let width = img.naturalWidth || img.width;
      let height = img.naturalHeight || img.height;

      if (width > maxDimension || height > maxDimension) {
        if (width >= height) {
          height = Math.round((height * maxDimension) / width);
          width = maxDimension;
        } else {
          width = Math.round((width * maxDimension) / height);
          height = maxDimension;
        }
      }

      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        URL.revokeObjectURL(objectUrl);
        resolve(null);
        return;
      }
      ctx.drawImage(img, 0, 0, width, height);

      let dataUrl = canvas.toDataURL('image/webp', quality);
      if (!dataUrl.startsWith('data:image/webp')) {
        dataUrl = canvas.toDataURL(
          file.type === 'image/png' ? 'image/png' : 'image/jpeg',
          quality
        );
      }

      URL.revokeObjectURL(objectUrl);
      resolve({
        id: `local-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        src: dataUrl,
        caption: cleanCaption,
      });
    };

    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      const reader = new FileReader();
      reader.onload = () => {
        resolve({
          id: `local-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          src: typeof reader.result === 'string' ? reader.result : '',
          caption: cleanCaption,
        });
      };
      reader.onerror = () => resolve(null);
      reader.readAsDataURL(file);
    };

    img.src = objectUrl;
  });
}

export function triggerFileDownload(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
