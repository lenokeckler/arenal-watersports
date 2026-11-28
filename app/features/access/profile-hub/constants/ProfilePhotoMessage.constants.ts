import {
  PROFILE_PHOTO_RESULT,
  type ProfilePhotoResult,
} from "@/app/constants/profile-photo/ProfilePhotoResult.constants";
import type { NullableRef } from "@/app/types";

export const PROFILE_PHOTO_MESSAGE: Record<
  ProfilePhotoResult,
  NullableRef<string>
> = {
  [PROFILE_PHOTO_RESULT.DONE]: null,
  [PROFILE_PHOTO_RESULT.FAILED]:
    "No se pudo guardar el cambio. Revise su conexión e intente de nuevo.",
  [PROFILE_PHOTO_RESULT.INVALID_IMAGE]:
    "No se pudo leer esa imagen. Escoja una foto JPG, PNG o WebP.",
  [PROFILE_PHOTO_RESULT.NOT_ALLOWED]:
    "Su sesión no permite cambiar la foto. Ingrese de nuevo.",
  [PROFILE_PHOTO_RESULT.TOO_LARGE]:
    "La foto pesa demasiado. Escoja otra.",
};
