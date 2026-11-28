export const PROFILE_IDENTITY_COPY = {
  AREAS: "Áreas",
  AVATAR_LABEL: "Iniciales de la persona",
  MARKS: "Marcas",
  ROLE: "Rol",
  SEPARATOR: " · ",
  USERNAME: (username: string): string => `@${username}`,
} as const;

export const PROFILE_MARK_LABEL: Record<string, string> = {
  encargado_general: "Encargado general",
  guia: "Guía",
  registro_guias_externos: "Registro de guías externos",
};
