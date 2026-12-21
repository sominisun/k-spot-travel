export interface CompanionClientContext {
  path: string;
  savedIds: string[];
  myLens: {
    selected: string[];
    resultId?: string;
  } | null;
}

export function sanitizeCompanionContext(value: unknown): CompanionClientContext {
  const input = value && typeof value === "object" ? value as Record<string, unknown> : {};
  const lens = input.myLens && typeof input.myLens === "object"
    ? input.myLens as Record<string, unknown>
    : null;
  return {
    path: typeof input.path === "string" && input.path.startsWith("/") ? input.path.slice(0, 240) : "/",
    savedIds: Array.isArray(input.savedIds)
      ? input.savedIds.filter((item): item is string => typeof item === "string" && item.length <= 100).slice(0, 20)
      : [],
    myLens: lens
      ? {
          selected: Array.isArray(lens.selected)
            ? lens.selected.filter((item): item is string => typeof item === "string" && item.length <= 100).slice(0, 5)
            : [],
          resultId: typeof lens.resultId === "string" ? lens.resultId.slice(0, 80) : undefined,
        }
      : null,
  };
}
