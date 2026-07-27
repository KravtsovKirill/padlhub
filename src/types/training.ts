export type City = "Москва" | "Санкт-Петербург";
export type TrainingLevel = "С нуля" | "Начальный";

export type Training = {
  id: string;
  date: string;
  time: string;
  durationMinutes: number;
  club: string;
  address: string;
  city: City;
  coach: string;
  initials: string;
  level: TrainingLevel;
  spots: number;
  capacity: number;
  court: string;
};
