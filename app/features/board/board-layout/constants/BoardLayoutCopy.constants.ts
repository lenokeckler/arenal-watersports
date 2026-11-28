export const BOARD_LAYOUT_COPY = {
  COLUMNS_LABEL: "Tarjetas por fila",
  COLUMNS_OPTION: (columns: number): string => `${columns}`,
  COLUMNS_OPTION_ARIA: (columns: number): string =>
    `${columns} tarjetas por fila`,
  SECTION_LABEL: "Tablero",
} as const;
