import {
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";
import { fetchTrainings } from "./api/trainings";
import {
  createScheduleDays,
  formatScheduleRange,
} from "./lib/schedule-dates";
import type { City, Training } from "./types/training";
import styles from "./App.module.css";

const formatFullDate = (date: string) =>
  new Intl.DateTimeFormat("ru-RU", {
    weekday: "long",
    day: "numeric",
    month: "long",
  }).format(new Date(`${date}T12:00:00`));

const formatSlotCount = (count: number) => {
  const lastTwoDigits = count % 100;
  const lastDigit = count % 10;

  if (lastTwoDigits >= 11 && lastTwoDigits <= 14) return `${count} слотов`;
  if (lastDigit === 1) return `${count} слот`;
  if (lastDigit >= 2 && lastDigit <= 4) return `${count} слота`;
  return `${count} слотов`;
};

const formatTrainingCount = (count: number) => {
  const lastTwoDigits = count % 100;
  const lastDigit = count % 10;

  if (lastTwoDigits >= 11 && lastTwoDigits <= 14) {
    return `${count} тренировок`;
  }
  if (lastDigit === 1) return `${count} тренировка`;
  if (lastDigit >= 2 && lastDigit <= 4) return `${count} тренировки`;
  return `${count} тренировок`;
};

export default function App() {
  const days = useMemo(() => createScheduleDays(7), []);
  const firstDay = days[0].id;
  const lastDay = days[days.length - 1].id;
  const [selectedDay, setSelectedDay] = useState(firstDay);
  const [city, setCity] = useState<City>("Москва");
  const [club, setClub] = useState("Все клубы");
  const [level, setLevel] = useState("Все уровни");
  const [trainings, setTrainings] = useState<Training[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedTraining, setSelectedTraining] = useState<Training | null>(
    null,
  );

  const loadTrainings = useCallback(
    async (signal?: AbortSignal, showLoader = true) => {
      if (showLoader) setIsLoading(true);
      setError(null);

      try {
        const schedule = await fetchTrainings({
          from: firstDay,
          to: lastDay,
          signal,
        });
        setTrainings(schedule);
      } catch (requestError) {
        if (
          requestError instanceof DOMException &&
          requestError.name === "AbortError"
        ) {
          return;
        }

        setError(
          requestError instanceof Error
            ? requestError.message
            : "Не удалось загрузить расписание",
        );
      } finally {
        if (showLoader) setIsLoading(false);
      }
    },
    [firstDay, lastDay],
  );

  useEffect(() => {
    const controller = new AbortController();

    fetchTrainings({
      from: firstDay,
      to: lastDay,
      signal: controller.signal,
    })
      .then((schedule) => {
        setTrainings(schedule);
      })
      .catch((requestError: unknown) => {
        if (
          requestError instanceof DOMException &&
          requestError.name === "AbortError"
        ) {
          return;
        }

        setError(
          requestError instanceof Error
            ? requestError.message
            : "Не удалось загрузить расписание",
        );
      })
      .finally(() => {
        if (!controller.signal.aborted) setIsLoading(false);
      });

    return () => controller.abort();
  }, [firstDay, lastDay]);

  const clubs = useMemo(
    () =>
      Array.from(
        new Set(
          trainings
            .filter((training) => training.city === city)
            .map((training) => training.club),
        ),
      ),
    [city, trainings],
  );

  const visibleTrainings = useMemo(
    () =>
      trainings.filter(
        (training) =>
          training.date === selectedDay &&
          training.city === city &&
          (club === "Все клубы" || training.club === club) &&
          (level === "Все уровни" || training.level === level),
      ),
    [selectedDay, city, club, level, trainings],
  );

  const dayCounts = useMemo(() => {
    const counts = new Map<string, number>();

    trainings
      .filter(
        (training) =>
          training.city === city &&
          (club === "Все клубы" || training.club === club) &&
          (level === "Все уровни" || training.level === level),
      )
      .forEach((training) => {
        counts.set(training.date, (counts.get(training.date) ?? 0) + 1);
      });

    return counts;
  }, [city, club, level, trainings]);

  const resetFilters = () => {
    setClub("Все клубы");
    setLevel("Все уровни");
  };

  const refreshSchedule = async () => {
    setSelectedDay(firstDay);
    setCity("Москва");
    setClub("Все клубы");
    setLevel("Все уровни");
    setIsRefreshing(true);
    await loadTrainings(undefined, false);
    window.setTimeout(() => setIsRefreshing(false), 450);
  };

  const handleCityChange = (value: string) => {
    setCity(value as City);
    setClub("Все клубы");
  };

  return (
    <main className={styles.page}>
      <header className={styles.topbar}>
        <div className={styles.brand} aria-label="Падл хаб">
          <span>ПАДЛ</span>
          <span className={styles.brandAccent}>хАБ</span>
        </div>
        <button
          className={styles.help}
          type="button"
          onClick={() =>
            document
              .getElementById("how-it-works")
              ?.scrollIntoView({ behavior: "smooth", block: "start" })
          }
        >
          Как всё пройдёт?
        </button>
      </header>

      <section className={styles.hero} aria-labelledby="page-title">
        <div>
          <p className={styles.eyebrow}>
            <span className={styles.liveDot} />
            Старт в паделе
          </p>
          <h1 id="page-title">
            Первые пробные
            <br />
            тренировки
          </h1>
        </div>
        <div className={styles.heroIntro}>
          <p>
            Всё необходимое уже на корте: тренер, ракетка и команда вашего
            уровня. Выберите удобный слот — остальное мы подготовили.
          </p>
          <div className={styles.heroFacts}>
            <span>90 минут</span>
            <span>До 4 игроков</span>
            <span>Инвентарь включён</span>
          </div>
        </div>
      </section>

      <section
        className={styles.schedule}
        aria-label="Расписание тренировок"
        aria-busy={isLoading}
      >
        <div className={styles.scheduleTop}>
          <div>
            <p className={styles.sectionKicker}>Расписание</p>
            <h2>Выберите дату</h2>
          </div>
          <p className={styles.weekLabel}>{formatScheduleRange(days)}</p>
        </div>

        <div className={styles.dateScroller}>
          {days.map((day) => {
            const selected = selectedDay === day.id;
            const count = dayCounts.get(day.id) ?? 0;

            return (
              <button
                key={day.id}
                type="button"
                className={`${styles.dateCard} ${
                  selected ? styles.dateCardActive : ""
                }`}
                aria-pressed={selected}
                onClick={() => setSelectedDay(day.id)}
              >
                <span className={styles.weekday}>{day.weekday}</span>
                <span className={styles.month}>{day.month}</span>
                <span className={styles.dayNumber}>{day.day}</span>
                <span className={styles.sessionCount}>
                  {formatSlotCount(count)}
                </span>
              </button>
            );
          })}
        </div>

        <div className={styles.filters}>
          <label className={styles.selectField}>
            <span>Город</span>
            <select
              value={city}
              onChange={(event) => handleCityChange(event.target.value)}
            >
              <option>Москва</option>
              <option>Санкт-Петербург</option>
            </select>
          </label>
          <label className={styles.selectField}>
            <span>Клуб</span>
            <select
              value={club}
              onChange={(event) => setClub(event.target.value)}
            >
              <option>Все клубы</option>
              {clubs.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </label>
          <label className={styles.selectField}>
            <span>Уровень</span>
            <select
              value={level}
              onChange={(event) => setLevel(event.target.value)}
            >
              <option>Все уровни</option>
              <option>С нуля</option>
              <option>Начальный</option>
            </select>
          </label>
          <button
            className={`${styles.reset} ${
              isRefreshing ? styles.resetActive : ""
            }`}
            type="button"
            onClick={() => void refreshSchedule()}
            aria-label="Обновить расписание"
            title="Обновить расписание"
            disabled={isLoading || isRefreshing}
          >
            <svg
              className={styles.refreshIcon}
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d="M17.65 6.35A7.94 7.94 0 0 0 12 4c-4.42 0-8 3.58-8 8s3.58 8 8 8c3.73 0 6.84-2.55 7.73-6h-2.08A6.01 6.01 0 1 1 12 6c1.66 0 3.14.69 4.22 1.78L13 11h7V4l-2.35 2.35Z" />
            </svg>
          </button>
        </div>

        <div className={styles.resultsHeading}>
          <p className={styles.selectedDate}>{formatFullDate(selectedDay)}</p>
          <p className={styles.resultCount} aria-live="polite">
            {formatTrainingCount(visibleTrainings.length)}
          </p>
        </div>

        {isLoading ? (
          <div className={styles.statusState} role="status">
            <span className={styles.loader} aria-hidden="true" />
            <div>
              <h3>Загружаем расписание</h3>
              <p>Получаем актуальные слоты тренировок.</p>
            </div>
          </div>
        ) : error ? (
          <div className={styles.statusState} role="alert">
            <p className={styles.statusMark}>!</p>
            <div>
              <h3>Расписание временно недоступно</h3>
              <p>{error}</p>
            </div>
            <button
              type="button"
              onClick={() => void loadTrainings(undefined, true)}
            >
              Повторить
            </button>
          </div>
        ) : visibleTrainings.length > 0 ? (
          <div className={styles.cards}>
            {visibleTrainings.map((training) => (
              <article className={styles.trainingCard} key={training.id}>
                <div className={styles.timeBlock}>
                  <p className={styles.time}>{training.time}</p>
                  <p className={styles.duration}>
                    {training.durationMinutes} мин
                  </p>
                </div>
                <div className={styles.trainingMain}>
                  <div className={styles.badges}>
                    <span className={styles.levelBadge}>{training.level}</span>
                    <span
                      className={`${styles.spotBadge} ${
                        training.spots === 1 ? styles.spotBadgeHot : ""
                      }`}
                    >
                      {training.spots === 1
                        ? "Последнее место"
                        : `${training.spots} места`}
                    </span>
                  </div>
                  <h3>Первая пробная тренировка</h3>
                  <p className={styles.location}>
                    {training.club}
                    <span>·</span>
                    {training.address}
                  </p>
                </div>
                <div className={styles.coach}>
                  <span className={styles.avatar}>{training.initials}</span>
                  <span>
                    <small>Тренер</small>
                    {training.coach}
                  </span>
                </div>
                <button
                  className={styles.detailsButton}
                  type="button"
                  onClick={() => setSelectedTraining(training)}
                  aria-label={`Подробнее о тренировке в ${training.time}`}
                >
                  <span>Подробнее</span>
                  <svg
                    className={styles.detailsIcon}
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path d="M7.2 5.5h10.05c.7 0 1.25.56 1.25 1.25V16.8a1.25 1.25 0 1 1-2.5 0v-7.03l-8.92 8.91a1.25 1.25 0 1 1-1.77-1.77l8.91-8.91H7.2a1.25 1.25 0 1 1 0-2.5Z" />
                  </svg>
                </button>
              </article>
            ))}
          </div>
        ) : (
          <div className={styles.emptyState}>
            <p className={styles.emptyMark}>0</p>
            <div>
              <h3>На эту дату слотов нет</h3>
              <p>Попробуйте другой день или сбросьте фильтры.</p>
            </div>
            <button type="button" onClick={resetFilters}>
              Сбросить фильтры
            </button>
          </div>
        )}
      </section>

      <section className={styles.firstTime} id="how-it-works">
        <div>
          <p className={styles.sectionKicker}>Можно не волноваться</p>
          <h2>Если вы впервые держите ракетку — вы по адресу.</h2>
        </div>
        <ol className={styles.steps}>
          <li>
            <span>01</span>
            <div>
              <h3>Приходите за 15 минут</h3>
              <p>Администратор встретит и выдаст инвентарь.</p>
            </div>
          </li>
          <li>
            <span>02</span>
            <div>
              <h3>Познакомьтесь с игрой</h3>
              <p>Тренер объяснит правила, удары и движение по корту.</p>
            </div>
          </li>
          <li>
            <span>03</span>
            <div>
              <h3>Сыграйте первый матч</h3>
              <p>В конце тренировки закрепите всё в короткой игре.</p>
            </div>
          </li>
        </ol>
      </section>

      <footer className={styles.footer}>
        <div className={styles.footerBrand}>ПАДЛ хАБ</div>
        <p>Пробные тренировки для тех, кто хочет начать.</p>
        <p>Москва · Санкт-Петербург</p>
      </footer>

      {selectedTraining && (
        <div
          className={styles.modalBackdrop}
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setSelectedTraining(null);
            }
          }}
        >
          <section
            className={styles.modal}
            role="dialog"
            aria-modal="true"
            aria-labelledby="training-title"
          >
            <button
              className={styles.modalClose}
              type="button"
              onClick={() => setSelectedTraining(null)}
              aria-label="Закрыть"
            >
              ×
            </button>
            <p className={styles.modalKicker}>Первая пробная</p>
            <h2 id="training-title">
              {selectedTraining.time} · {selectedTraining.durationMinutes} мин
            </h2>
            <p className={styles.modalLocation}>{selectedTraining.club}</p>
            <dl className={styles.modalDetails}>
              <div>
                <dt>Когда</dt>
                <dd>{formatFullDate(selectedTraining.date)}</dd>
              </div>
              <div>
                <dt>Где</dt>
                <dd>
                  {selectedTraining.address}, {selectedTraining.court}
                </dd>
              </div>
              <div>
                <dt>Тренер</dt>
                <dd>{selectedTraining.coach}</dd>
              </div>
              <div>
                <dt>Места</dt>
                <dd>
                  Осталось {selectedTraining.spots} из{" "}
                  {selectedTraining.capacity}
                </dd>
              </div>
            </dl>
            <div className={styles.modalNote}>
              Ракетка и мячи включены. Приходите в спортивной одежде и обуви с
              нескользящей подошвой.
            </div>
          </section>
        </div>
      )}
    </main>
  );
}
