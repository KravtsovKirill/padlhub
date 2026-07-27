import type { Training } from "../types/training";

const apiUrl = (import.meta.env.VITE_API_URL ?? "/api").replace(/\/$/, "");

type TrainingRequest = {
  from: string;
  to: string;
  signal?: AbortSignal;
};

export async function fetchTrainings({
  from,
  to,
  signal,
}: TrainingRequest): Promise<Training[]> {
  const query = new URLSearchParams({ from, to });
  const response = await fetch(`${apiUrl}/trainings?${query}`, { signal });

  if (!response.ok) {
    throw new Error(`Не удалось загрузить расписание: ${response.status}`);
  }

  const data: unknown = await response.json();

  if (!Array.isArray(data)) {
    throw new Error("API вернул расписание в неизвестном формате");
  }

  return data as Training[];
}
