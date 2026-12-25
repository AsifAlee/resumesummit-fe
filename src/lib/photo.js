/** Side of the saved square, in px. Sharp in print, small enough to save with the resume. */
const PHOTO_SIZE = 600;
const MAX_FILE_BYTES = 15 * 1024 * 1024;

export const PHOTO_TYPES = ["image/jpeg", "image/png", "image/webp"];

/** A problem worth showing to the user as it is. */
export class PhotoError extends Error {}

/**
 * Crops a picture to a square, shrinks it and returns it as a JPEG data URL.
 * Everything happens in the browser, and re-encoding drops metadata such as
 * the location a phone saves with a photo.
 */
export async function preparePhoto(file) {
  if (!PHOTO_TYPES.includes(file.type)) throw new PhotoError("Choose a JPG, PNG or WebP picture.");
  if (file.size > MAX_FILE_BYTES) throw new PhotoError("That picture is over 15 MB. Choose a smaller one.");

  let image;
  try {
    image = await createImageBitmap(file);
  } catch {
    throw new PhotoError("We couldn’t open that picture. Try a different one.");
  }

  const side = Math.min(image.width, image.height);
  const size = Math.min(PHOTO_SIZE, side);
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new PhotoError("We couldn’t open that picture. Try a different one.");
  // JPEG has no transparency; without this, see-through areas turn black.
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, size, size);
  ctx.imageSmoothingQuality = "high";
  // Faces sit in the upper part of a tall picture, so crop more off the bottom.
  ctx.drawImage(image, (image.width - side) / 2, (image.height - side) * 0.25, side, side, 0, 0, size, size);
  image.close();
  return canvas.toDataURL("image/jpeg", 0.85);
}
