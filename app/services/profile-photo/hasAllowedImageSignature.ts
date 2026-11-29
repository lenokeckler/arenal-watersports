import { IMAGE_SIGNATURES } from "./imageSignatures.constants";

export const hasAllowedImageSignature = (
  bytes: Buffer
): boolean =>
  IMAGE_SIGNATURES.some((signature) =>
    signature.every((part) =>
      part.bytes.every(
        (value, index) =>
          bytes[part.offset + index] === value
      )
    )
  );
