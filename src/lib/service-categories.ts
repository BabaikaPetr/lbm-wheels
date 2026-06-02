export const SERVICE_CATEGORY_LABELS: Record<string, string> = {
  oil: "Масла и жидкости",
  maintenance: "Обслуживание",
  custom: "Кастомные доработки",
  other: "Другие услуги",
};

export function serviceCategoryLabel(category: string) {
  return SERVICE_CATEGORY_LABELS[category] ?? category;
}
