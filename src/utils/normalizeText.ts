export const normalizeText = (value: string): string => {
  return value
    .toLowerCase()
    .trim()
    .replace(/ø/g, "o")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
};
