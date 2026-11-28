import type { ImageSignaturePart } from "./models/ImageSignaturePart.interface";

const JPEG_SIGNATURE: readonly ImageSignaturePart[] = [
  { bytes: [0xff, 0xd8, 0xff], offset: 0 },
];

const PNG_SIGNATURE: readonly ImageSignaturePart[] = [
  {
    bytes: [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a],
    offset: 0,
  },
];

const WEBP_SIGNATURE: readonly ImageSignaturePart[] = [
  { bytes: [0x52, 0x49, 0x46, 0x46], offset: 0 },
  { bytes: [0x57, 0x45, 0x42, 0x50], offset: 8 },
];

export const IMAGE_SIGNATURES = [
  JPEG_SIGNATURE,
  PNG_SIGNATURE,
  WEBP_SIGNATURE,
] as const;
