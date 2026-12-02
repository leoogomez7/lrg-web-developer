export type GalleryImages = [string, ...string[]];

const hasImages = (images: string[]): images is GalleryImages => images.length > 0;

export function getAssetGalleryImages(
  assets: Record<string, string>,
  folderPath: string,
): GalleryImages {
  const images = Object.entries(assets)
    .filter(([path]) => path.includes(folderPath))
    .sort(([left], [right]) => left.localeCompare(right))
    .map(([, image]) => image);

  if (!hasImages(images)) {
    throw new Error(`No gallery images found in "${folderPath}".`);
  }

  return images;
}
