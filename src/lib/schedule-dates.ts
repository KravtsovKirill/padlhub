export type ScheduleDay = {
  id: string;
  weekday: string;
  month: string;
  day: string;
};

const toDateId = (date: Date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

export const createScheduleDays = (
  count: number,
  today = new Date(),
): ScheduleDay[] => {
  const start = new Date(
    today.getFullYear(),
    today.getMonth(),
    today.getDate(),
    12,
  );

  return Array.from({ length: count }, (_, index) => {
    const date = new Date(start);
    date.setDate(start.getDate() + index);

    return {
      id: toDateId(date),
      weekday: new Intl.DateTimeFormat("ru-RU", {
        weekday: "short",
      })
        .format(date)
        .replace(".", "")
        .toUpperCase(),
      month: new Intl.DateTimeFormat("ru-RU", {
        month: "short",
      })
        .format(date)
        .replace(".", "")
        .slice(0, 3)
        .toUpperCase(),
      day: String(date.getDate()).padStart(2, "0"),
    };
  });
};

const formatRangeDate = (dateId: string) =>
  new Intl.DateTimeFormat("ru-RU", {
    day: "numeric",
    month: "long",
  }).format(new Date(`${dateId}T12:00:00`));

export const formatScheduleRange = (days: ScheduleDay[]) => {
  const firstDay = days.at(0);
  const lastDay = days.at(-1);

  if (!firstDay || !lastDay) return "";
  return `${formatRangeDate(firstDay.id)} — ${formatRangeDate(lastDay.id)}`;
};
