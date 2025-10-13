export const typography = {
  h1: { fontSize: 32, lineHeight: 34, fontWeight: 'bold' as const },
  h2: { fontSize: 24, lineHeight: 28, fontWeight: 'bold' as const },
  h3: { fontSize: 20, lineHeight: 24, fontWeight: 'bold' as const },
  body: { fontSize: 16, lineHeight: 22, fontWeight: 'normal' as const },
};

export type Typography = typeof typography;
