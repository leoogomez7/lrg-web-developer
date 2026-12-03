import { useCallback, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { GalleryImages } from "@/lib/asset-gallery";

type ImageLightboxProps = {
  images: GalleryImages;
  initialIndex: number;
  title: string;
  onClose: () => void;
};

function ImageLightbox({ images, initialIndex, title, onClose }: ImageLightboxProps) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);

  const navigateImage = useCallback(
    (direction: -1 | 1) => {
      setCurrentIndex((index) => (index + direction + images.length) % images.length);
    },
    [images.length],
  );

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowLeft") navigateImage(-1);
      if (event.key === "ArrowRight") navigateImage(1);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [navigateImage, onClose]);

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`Imagen ampliada: ${title}`}
        className="relative flex h-full w-full items-center justify-center"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          aria-label="Cerrar imagen ampliada"
          onClick={onClose}
          className="absolute right-0 top-0 z-10 rounded-full border border-white/15 bg-black/50 p-3 text-white transition hover:bg-white/15"
        >
          <X className="h-5 w-5" />
        </button>

        {images.length > 1 && (
          <button
            type="button"
            aria-label="Imagen anterior"
            onClick={() => navigateImage(-1)}
            className="absolute left-0 z-10 rounded-full border border-white/15 bg-black/50 p-3 text-white transition hover:bg-white/15"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
        )}

        <img
          src={images[currentIndex]}
          alt={`${title}, imagen ${currentIndex + 1} de ${images.length}`}
          decoding="async"
          className="max-h-[calc(100dvh-5rem)] max-w-[calc(100vw-2rem)] object-contain"
        />

        {images.length > 1 && (
          <button
            type="button"
            aria-label="Imagen siguiente"
            onClick={() => navigateImage(1)}
            className="absolute right-0 z-10 rounded-full border border-white/15 bg-black/50 p-3 text-white transition hover:bg-white/15"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        )}

        <span className="absolute bottom-0 rounded-full bg-black/60 px-3 py-1 text-xs text-white/80">
          {title} · {currentIndex + 1} / {images.length}
        </span>
      </div>
    </div>,
    document.body,
  );
}

type ImageGalleryProps = {
  images: GalleryImages;
  title: string;
  showFrame?: boolean;
};

export default function ImageGallery({
  images,
  title,
  showFrame = true,
}: ImageGalleryProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const navigateImage = (direction: -1 | 1) => {
    setCurrentIndex((index) => (index + direction + images.length) % images.length);
  };

  const closeLightbox = useCallback(() => setLightboxOpen(false), []);

  return (
    <>
      <div
        className={`mt-3 overflow-hidden ${
          showFrame ? "rounded-3xl border border-white/10 bg-slate-900" : ""
        }`}
      >
        <button
          type="button"
          onClick={() => setLightboxOpen(true)}
          aria-label={`Ver imagen completa de ${title}`}
          className="group relative flex h-64 w-full items-center justify-center sm:h-80 md:h-96"
        >
          <img
            src={images[currentIndex]}
            alt={`${title}, imagen ${currentIndex + 1} de ${images.length}`}
            decoding="async"
            className="h-full w-full object-contain"
          />
          <span className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
            <span className="rounded-full bg-white/10 px-4 py-2 text-xs text-white backdrop-blur">
              Ver imagen
            </span>
          </span>
        </button>
      </div>

      <div
        className="mt-3 flex items-center justify-center gap-3"
        role="group"
        aria-label={`Navegar imágenes de ${title}`}
      >
        <button
          type="button"
          aria-label="Imagen anterior"
          onClick={() => navigateImage(-1)}
          disabled={images.length === 1}
          className="rounded-full border border-white/10 bg-white/5 p-2 text-muted-foreground transition hover:bg-white/10 hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>

        <div className="flex items-center gap-2">
          {images.map((image, index) => (
            <button
              key={image}
              type="button"
              aria-label={`Ver imagen ${index + 1}`}
              aria-pressed={currentIndex === index}
              onClick={() => setCurrentIndex(index)}
              className="flex h-6 w-6 items-center justify-center"
            >
              <span
                className={`h-2 w-2 rounded-full transition-colors ${
                  currentIndex === index ? "bg-cyan" : "bg-white/30 hover:bg-white/60"
                }`}
              />
            </button>
          ))}
        </div>

        <span className="min-w-8 text-center text-xs text-muted-foreground">
          {currentIndex + 1} / {images.length}
        </span>

        <button
          type="button"
          aria-label="Imagen siguiente"
          onClick={() => navigateImage(1)}
          disabled={images.length === 1}
          className="rounded-full border border-white/10 bg-white/5 p-2 text-muted-foreground transition hover:bg-white/10 hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>

      {lightboxOpen && (
        <ImageLightbox
          images={images}
          initialIndex={currentIndex}
          title={title}
          onClose={closeLightbox}
        />
      )}
    </>
  );
}
