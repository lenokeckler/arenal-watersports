import { PROFILE_PHOTO_COPY } from "@/app/features/access/profile-hub/constants/ProfilePhotoCopy.constants";

export const E2E_PROFILE_PHOTO_COPY = PROFILE_PHOTO_COPY;

export const E2E_PROFILE_PHOTO_CHOOSE_PATTERN = new RegExp(
  `${PROFILE_PHOTO_COPY.CHOOSE_GALLERY}|${PROFILE_PHOTO_COPY.CHOOSE_FILE}`
);

export const E2E_PROFILE_PHOTO_IMAGE_SELECTOR = "img";

export const E2E_PROFILE_PHOTO_FILE = {
  MIME_TYPE: "image/png",
  NAME: "profile-sample.png",
  UNREADABLE_CONTENT: "this is not an image",
} as const;

export const E2E_PROFILE_PHOTO_ARROW_KEY = "ArrowRight";

export const E2E_PROFILE_PHOTO_SAMPLE_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="600">
<rect width="900" height="600" fill="#7cc6e8"/>
<rect y="390" width="900" height="210" fill="#1f6f8b"/>
<circle cx="720" cy="130" r="70" fill="#ffd166"/>
<circle cx="450" cy="260" r="105" fill="#f2b999"/>
<path d="M260 600c20-160 100-230 190-230s170 70 190 230z" fill="#ef6f6c"/>
</svg>`;

export const E2E_PROFILE_PHOTO_SCREENSHOT_BASENAME = {
  EMPTY: "profile-photo-empty",
  OPTIONS: "profile-photo-options",
  FRAMING: "profile-photo-framing",
  SAVED: "profile-photo-saved",
  MENU: "profile-photo-menu",
  REMOVAL: "profile-photo-removal",
  UNREADABLE: "profile-photo-unreadable",
} as const;
