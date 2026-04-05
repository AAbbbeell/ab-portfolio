import { useCallback, useMemo, useState } from 'react';
import { Upload, X, Loader2, Image as ImageIcon, Maximize2 } from 'lucide-react';
import { uploadImage } from '@/lib/storage';
import { cn } from '@/lib/utils';
import { Dialog, DialogContent } from '@/components/ui/dialog';

interface ImageUploadProps {
  value: string;
  onChange: (url: string) => void;
  folder?: 'projects' | 'testimonials' | 'about' | 'services';
  label?: string;
  className?: string;
}

export const ImageUpload = ({ value, onChange, folder = 'projects', label, className }: ImageUploadProps) => {
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [dimensions, setDimensions] = useState<{ width: number; height: number } | null>(null);
  const [showFullSize, setShowFullSize] = useState(false);

  const handleImageLoad = (e: React.SyntheticEvent<HTMLImageElement>) => {
    const img = e.currentTarget;
    setDimensions({ width: img.naturalWidth, height: img.naturalHeight });
  };

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleUpload = useCallback(async (file: File) => {
    setIsUploading(true);
    setError(null);

    try {
      const result = await uploadImage(file, folder);
      
      if (result.error) {
        setError(result.error);
      } else {
        onChange(result.url);
      }
    } catch (err) {
      setError('Upload failed. Please try again.');
      console.error('Upload error:', err);
    } finally {
      setIsUploading(false);
    }
  }, [folder, onChange]);

  const handleDrop = useCallback(async (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);

    const files = Array.from(e.dataTransfer.files);
    const imageFile = files.find(file => file.type.startsWith('image/'));

    if (!imageFile) {
      setError('Please drop an image file');
      return;
    }

    await handleUpload(imageFile);
  }, [handleUpload]);

  const handleFileInput = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setError('Please select an image file');
      return;
    }

    await handleUpload(file);
  };

  const handleRemove = () => {
    onChange('');
    setError(null);
    setDimensions(null);
  };

  return (
    <div className={cn('space-y-2', className)}>
      {label && <label className="text-sm font-medium">{label}</label>}
      
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={cn(
          'relative border-2 border-dashed rounded-lg transition-colors',
          isDragging ? 'border-primary bg-primary/5' : 'border-border',
          isUploading && 'opacity-50 cursor-not-allowed',
          !value && 'hover:border-primary/50'
        )}
      >
        {value ? (
          <div className="relative group">
            <div 
              className="relative h-48 bg-muted rounded-lg overflow-hidden cursor-pointer"
              onClick={() => setShowFullSize(true)}
            >
              <img
                src={value}
                alt="Preview"
                className="w-full h-full object-contain"
                onLoad={handleImageLoad}
              />
              {dimensions && (
                <div className="absolute top-2 left-2 bg-black/70 text-white text-xs px-2 py-1 rounded">
                  {dimensions.width} × {dimensions.height}
                </div>
              )}
              <div className="absolute bottom-2 right-2 bg-black/70 text-white p-1.5 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                <Maximize2 className="h-4 w-4" />
              </div>
            </div>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleRemove();
              }}
              className="absolute top-2 right-2 p-1.5 bg-destructive text-destructive-foreground rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-destructive/90"
              disabled={isUploading}
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        ) : (
          <label className="flex flex-col items-center justify-center h-48 cursor-pointer">
            <input
              type="file"
              accept="image/*"
              onChange={handleFileInput}
              className="hidden"
              disabled={isUploading}
            />
            {isUploading ? (
              <>
                <Loader2 className="h-10 w-10 text-muted-foreground animate-spin mb-2" />
                <p className="text-sm text-muted-foreground">Uploading...</p>
              </>
            ) : (
              <>
                <Upload className="h-10 w-10 text-muted-foreground mb-2" />
                <p className="text-sm text-muted-foreground mb-1">
                  Drop image here or click to browse
                </p>
                <p className="text-xs text-muted-foreground">PNG, JPG, GIF up to 10MB</p>
              </>
            )}
          </label>
        )}
      </div>

      {error && (
        <p className="text-sm text-destructive">{error}</p>
      )}

      <Dialog open={showFullSize} onOpenChange={setShowFullSize}>
        <DialogContent className="max-w-[90vw] max-h-[90vh] p-2">
          <div className="relative flex items-center justify-center">
            <img
              src={value}
              alt="Full size preview"
              className="max-w-full max-h-[85vh] object-contain"
            />
            {dimensions && (
              <div className="absolute top-4 left-4 bg-black/70 text-white text-sm px-3 py-1.5 rounded">
                {dimensions.width} × {dimensions.height} px
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

interface ImagePreviewItemProps {
  url: string;
  index: number;
  onRemove: (index: number) => void;
  onClick: (url: string, dimensions: { width: number; height: number } | null) => void;
  disabled?: boolean;
}

const ImagePreviewItem = ({ url, index, onRemove, onClick, disabled }: ImagePreviewItemProps) => {
  const [dimensions, setDimensions] = useState<{ width: number; height: number } | null>(null);

  const handleImageLoad = (e: React.SyntheticEvent<HTMLImageElement>) => {
    const img = e.currentTarget;
    setDimensions({ width: img.naturalWidth, height: img.naturalHeight });
  };

  return (
    <div className="relative group">
      <div 
        className="relative h-32 bg-muted rounded-lg overflow-hidden cursor-pointer"
        onClick={() => onClick(url, dimensions)}
      >
        <img
          src={url}
          alt={`Image ${index + 1}`}
          className="w-full h-full object-contain"
          onLoad={handleImageLoad}
        />
        {dimensions && (
          <div className="absolute bottom-1 left-1 bg-black/70 text-white text-[10px] px-1.5 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity">
            {dimensions.width} × {dimensions.height}
          </div>
        )}
        <div className="absolute top-1 right-1 bg-black/70 text-white p-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">
          <Maximize2 className="h-3 w-3" />
        </div>
      </div>
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onRemove(index);
        }}
        className="absolute -top-1 -right-1 p-1 bg-destructive text-destructive-foreground rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-destructive/90"
        disabled={disabled}
      >
        <X className="h-3 w-3" />
      </button>
    </div>
  );
};

interface MultiImageUploadProps {
  value: string;
  onChange: (urls: string) => void;
  folder?: 'projects' | 'testimonials' | 'about' | 'services';
  label?: string;
  className?: string;
}

export const MultiImageUpload = ({ value, onChange, folder = 'projects', label, className }: MultiImageUploadProps) => {
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedImage, setSelectedImage] = useState<{ url: string; dimensions: { width: number; height: number } | null } | null>(null);

  const images = useMemo(
    () => (value ? value.split(',').map(url => url.trim()).filter(Boolean) : []),
    [value],
  );

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleUpload = useCallback(async (files: File[]) => {
    setIsUploading(true);
    setError(null);

    try {
      const uploadPromises = files.map(file => uploadImage(file, folder));
      const results = await Promise.all(uploadPromises);
      
      const successfulUploads = results.filter(r => !r.error);
      const failedUploads = results.filter(r => r.error);

      if (failedUploads.length > 0) {
        setError(`${failedUploads.length} upload(s) failed`);
      }

      if (successfulUploads.length > 0) {
        const newUrls = successfulUploads.map(r => r.url);
        const allUrls = [...images, ...newUrls];
        onChange(allUrls.join(', '));
      }
    } catch (err) {
      setError('Upload failed. Please try again.');
      console.error('Upload error:', err);
    } finally {
      setIsUploading(false);
    }
  }, [folder, images, onChange]);

  const handleDrop = useCallback(async (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);

    const files = Array.from(e.dataTransfer.files).filter(file => file.type.startsWith('image/'));

    if (files.length === 0) {
      setError('Please drop image files');
      return;
    }

    await handleUpload(files);
  }, [handleUpload]);

  const handleFileInput = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []).filter(file => file.type.startsWith('image/'));
    
    if (files.length === 0) {
      setError('Please select image files');
      return;
    }

    await handleUpload(files);
  };

  const handleRemove = (index: number) => {
    const newImages = images.filter((_, i) => i !== index);
    onChange(newImages.join(', '));
    setError(null);
  };

  return (
    <div className={cn('space-y-2', className)}>
      {label && <label className="text-sm font-medium">{label}</label>}
      
      {images.length > 0 && (
        <div className="grid grid-cols-3 gap-2 mb-2">
          {images.map((url, index) => (
            <ImagePreviewItem
              key={index}
              url={url}
              index={index}
              onRemove={handleRemove}
              onClick={(url, dimensions) => setSelectedImage({ url, dimensions })}
              disabled={isUploading}
            />
          ))}
        </div>
      )}

      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={cn(
          'relative border-2 border-dashed rounded-lg transition-colors',
          isDragging ? 'border-primary bg-primary/5' : 'border-border',
          isUploading && 'opacity-50 cursor-not-allowed',
          'hover:border-primary/50'
        )}
      >
        <label className="flex flex-col items-center justify-center h-32 cursor-pointer">
          <input
            type="file"
            accept="image/*"
            multiple
            onChange={handleFileInput}
            className="hidden"
            disabled={isUploading}
          />
          {isUploading ? (
            <>
              <Loader2 className="h-8 w-8 text-muted-foreground animate-spin mb-2" />
              <p className="text-sm text-muted-foreground">Uploading...</p>
            </>
          ) : (
            <>
              <ImageIcon className="h-8 w-8 text-muted-foreground mb-2" />
              <p className="text-sm text-muted-foreground mb-1">
                Drop images here or click to browse
              </p>
              <p className="text-xs text-muted-foreground">Multiple images allowed</p>
            </>
          )}
        </label>
      </div>

      {error && (
        <p className="text-sm text-destructive">{error}</p>
      )}

      <Dialog open={!!selectedImage} onOpenChange={() => setSelectedImage(null)}>
        <DialogContent className="max-w-[90vw] max-h-[90vh] p-2">
          {selectedImage && (
            <div className="relative flex items-center justify-center">
              <img
                src={selectedImage.url}
                alt="Full size preview"
                className="max-w-full max-h-[85vh] object-contain"
              />
              {selectedImage.dimensions && (
                <div className="absolute top-4 left-4 bg-black/70 text-white text-sm px-3 py-1.5 rounded">
                  {selectedImage.dimensions.width} × {selectedImage.dimensions.height} px
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};
