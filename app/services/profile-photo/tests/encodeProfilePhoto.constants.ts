export const SOURCE_PHOTO = {
  channels: 3,
  height: 900,
  width: 1200,
} as const;

export const SOURCE_COLOR = { b: 90, g: 140, r: 20 };

export const LOCATION_EXIF = {
  IFD0: { Copyright: "Muelle de prueba" },
  IFD3: {
    GPSLatitude: "10/1 28/1 0/1",
    GPSLatitudeRef: "N",
    GPSLongitude: "84/1 45/1 0/1",
    GPSLongitudeRef: "W",
  },
};

export const ACCEPTED_FORMATS = [
  "jpeg",
  "png",
  "webp",
] as const;

export const DISGUISED_FILES = [
  {
    kind: "an SVG with a script",
    content: "<svg><script>alert(1)</script></svg>",
  },
  {
    kind: "an HTML page",
    content: "<!doctype html><script>alert(1)</script>",
  },
  {
    kind: "a GIF",
    content: "GIF89a\u0001\u0000\u0001\u0000",
  },
  { kind: "an empty file", content: "" },
] as const;

export const BROKEN_JPEG_HEADER = [
  0xff, 0xd8, 0xff, 0xe0, 0x00, 0x10,
] as const;
