import { useRef } from 'react';
import { ImagePlus, X } from 'lucide-react';
import { useImageUpload } from '../../hooks/useImageUpload';
import { useSignedScreenshotUrl } from '../../hooks/useSignedScreenshotUrl';
import { Spinner } from '../ui/Spinner';

interface ScreenshotUploaderProps {
  path: string | null;
  onChange: (path: string | null) => void;
}

export function ScreenshotUploader({ path, onChange }: ScreenshotUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const upload = useImageUpload('trade-screenshots');
  const { data: signedUrl } = useSignedScreenshotUrl(path);

  const handleFile = async (file: File | undefined) => {
    if (!file) return;
    const uploadedPath = await upload.mutateAsync(file);
    onChange(uploadedPath);
  };

  return (
    <div className="flex flex-col gap-2">
      <span className="text-sm font-medium text-ink-muted">Screenshot chart (opsional)</span>
      {path && signedUrl ? (
        <div className="relative w-fit">
          <img src={signedUrl} alt="Trade screenshot" className="max-h-48 rounded-lg border border-border" />
          <button
            type="button"
            onClick={() => onChange(null)}
            className="absolute -right-2 -top-2 rounded-full bg-critical p-1 text-white shadow"
            aria-label="Remove screenshot"
          >
            <X size={14} />
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={upload.isPending}
          className="flex h-28 w-full items-center justify-center gap-2 rounded-lg border border-dashed border-border bg-surface-2 text-sm text-ink-muted hover:border-accent disabled:opacity-60"
        >
          {upload.isPending ? <Spinner size={18} /> : <ImagePlus size={18} />}
          {upload.isPending ? 'Mengunggah...' : 'Upload screenshot'}
        </button>
      )}
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => handleFile(e.target.files?.[0])}
      />
    </div>
  );
}
