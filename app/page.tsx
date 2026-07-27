"use client";

import { useMemo, useState } from "react";
import styles from "./page.module.css";

type Training = {
  id: number;
  date: string;
  time: string;
  duration: string;
  club: string;
  address: string;
  city: "Москва" | "Санкт-Петербург";
  coach: string;
  initials: string;
  level: "С нуля" | "Начальный";
  spots: number;
  court: string;
};

const days = [
  { id: "2026-07-27", weekday: "ПН", month: "ИЮЛ", day: "27", count: 2 },
  { id: "2026-07-28", weekday: "ВТ", month: "ИЮЛ", day: "28", count: 3 },
  { id: "2026-07-29", weekday: "СР", month: "ИЮЛ", day: "29", count: 2 },
  { id: "2026-07-30", weekday: "ЧТ", month: "ИЮЛ", day: "30", count: 3 },
  { id: "2026-07-31", weekday: "ПТ", month: "ИЮЛ", day: "31", count: 2 },
  { id: "2026-08-01", weekday: "СБ", month: "АВГ", day: "01", count: 3 },
  { id: "2026-08-02", weekday: "ВС", month: "АВГ", day: "02", count: 1 },
];

const trainings: Training[] = [
  {
    id: 1,
    date: "2026-07-27",
    time: "10:00",
    duration: "90 мин",
    club: "Padel Point Сколково",
    address: "Большой бульвар, 42с1",
    city: "Москва",
    coach: "Антон Селезнёв",
    initials: "АС",
    level: "С нуля",
    spots: 3,
    court: "Корт №3",
  },
  {
    id: 2,
    date: "2026-07-27",
    time: "19:30",
    duration: "90 мин",
    club: "Лужники Padel",
    address: "Лужнецкая наб., 24с9",
    city: "Москва",
    coach: "Мария Волкова",
    initials: "МВ",
    level: "С нуля",
    spots: 1,
    court: "Корт №6",
  },
  {
    id: 3,
    date: "2026-07-28",
    time: "09:00",
    duration: "90 мин",
    club: "Лужники Padel",
    address: "Лужнецкая наб., 24с9",
    city: "Москва",
    coach: "Мария Волкова",
    initials: "МВ",
    level: "Начальный",
    spots: 4,
    court: "Корт №2",
  },
  {
    id: 4,
    date: "2026-07-28",
    time: "17:00",
    duration: "90 мин",
    club: "Padel Point Сколково",
    address: "Большой бульвар, 42с1",
    city: "Москва",
    coach: "Антон Селезнёв",
    initials: "АС",
    level: "С нуля",
    spots: 2,
    court: "Корт №1",
  },
  {
    id: 5,
    date: "2026-07-28",
    time: "20:30",
    duration: "90 мин",
    club: "PadelHub Ленинградка",
    address: "Ленинградское ш., 45",
    city: "Москва",
    coach: "Даниил Котов",
    initials: "ДК",
    level: "С нуля",
    spots: 1,
    court: "Корт №4",
  },
  {
    id: 6,
    date: "2026-07-29",
    time: "12:00",
    duration: "90 мин",
    club: "PadelHub Ленинградка",
    address: "Ленинградское ш., 45",
    city: "Москва",
    coach: "Даниил Котов",
    initials: "ДК",
    level: "С нуля",
    spots: 3,
    court: "Корт №5",
  },
  {
    id: 7,
    date: "2026-07-29",
    time: "19:00",
    duration: "90 мин",
    club: "Padel Point Сколково",
    address: "Большой бульвар, 42с1",
    city: "Москва",
    coach: "Антон Селезнёв",
    initials: "АС",
    level: "Начальный",
    spots: 2,
    court: "Корт №2",
  },
  {
    id: 8,
    date: "2026-07-30",
    time: "11:00",
    duration: "90 мин",
    club: "Лужники Padel",
    address: "Лужнецкая наб., 24с9",
    city: "Москва",
    coach: "Мария Волкова",
    initials: "МВ",
    level: "С нуля",
    spots: 4,
    court: "Корт №3",
  },
  {
    id: 9,
    date: "2026-07-30",
    time: "18:30",
    duration: "90 мин",
    club: "Padel Point Сколково",
    address: "Большой бульвар, 42с1",
    city: "Москва",
    coach: "Антон Селезнёв",
    initials: "АС",
    level: "С нуля",
    spots: 1,
    court: "Корт №4",
  },
  {
    id: 10,
    date: "2026-07-30",
    time: "20:00",
    duration: "90 мин",
    club: "Primorskaya Padel",
    address: "Приморский пр., 80",
    city: "Санкт-Петербург",
    coach: "Елена Орлова",
    initials: "ЕО",
    level: "С нуля",
    spots: 3,
    court: "Корт №2",
  },
  {
    id: 11,
    date: "2026-07-31",
    time: "10:30",
    duration: "90 мин",
    club: "Primorskaya Padel",
    address: "Приморский пр., 80",
    city: "Санкт-Петербург",
    coach: "Елена Орлова",
    initials: "ЕО",
    level: "Начальный",
    spots: 2,
    court: "Корт №1",
  },
  {
    id: 12,
    date: "2026-07-31",
    time: "19:30",
    duration: "90 мин",
    club: "PadelHub Ленинградка",
    address: "Ленинградское ш., 45",
    city: "Москва",
    coach: "Даниил Котов",
    initials: "ДК",
    level: "С нуля",
    spots: 4,
    court: "Корт №6",
  },
  {
    id: 13,
    date: "2026-08-01",
    time: "09:30",
    duration: "90 мин",
    club: "Лужники Padel",
    address: "Лужнецкая наб., 24с9",
    city: "Москва",
    coach: "Мария Волкова",
    initials: "МВ",
    level: "С нуля",
    spots: 3,
    court: "Корт №1",
  },
  {
    id: 14,
    date: "2026-08-01",
    time: "14:00",
    duration: "90 мин",
    club: "Padel Point Сколково",
    address: "Большой бульвар, 42с1",
    city: "Москва",
    coach: "Антон Селезнёв",
    initials: "АС",
    level: "Начальный",
    spots: 2,
    court: "Корт №5",
  },
  {
    id: 15,
    date: "2026-08-01",
    time: "18:00",
    duration: "90 мин",
    club: "Primorskaya Padel",
    address: "Приморский пр., 80",
    city: "Санкт-Петербург",
    coach: "Елена Орлова",
    initials: "ЕО",
    level: "С нуля",
    spots: 1,
    court: "Корт №3",
  },
  {
    id: 16,
    date: "2026-08-02",
    time: "12:30",
    duration: "90 мин",
    club: "PadelHub Ленинградка",
    address: "Ленинградское ш., 45",
    city: "Москва",
    coach: "Даниил Котов",
    initials: "ДК",
    level: "С нуля",
    spots: 3,
    court: "Корт №2",
  },
];

const formatFullDate = (date: string) =>
  new Intl.DateTimeFormat("ru-RU", {
    weekday: "long",
    day: "numeric",
    month: "long",
  }).format(new Date(`${date}T12:00:00`));

export default function Home() {
  const [selectedDay, setSelectedDay] = useState(days[0].id);
  const [city, setCity] = useState("Москва");
  const [club, setClub] = useState("Все клубы");
  const [level, setLevel] = useState("Все уровни");
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [selectedTraining, setSelectedTraining] = useState<Training | null>(
    null,
  );

  const clubs = useMemo(
    () =>
      Array.from(
        new Set(
          trainings
            .filter((training) => training.city === city)
            .map((training) => training.club),
        ),
      ),
    [city],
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
    [selectedDay, city, club, level],
  );

  const resetFilters = () => {
    setClub("Все клубы");
    setLevel("Все уровни");
  };

  const refreshSchedule = () => {
    setSelectedDay(days[0].id);
    setCity("Москва");
    setClub("Все клубы");
    setLevel("Все уровни");
    setIsRefreshing(true);
    window.setTimeout(() => setIsRefreshing(false), 450);
  };

  const handleCityChange = (value: string) => {
    setCity(value);
    setClub("Все клубы");
  };

  return (
    <main className={styles.page}>
      <header className={styles.topbar}>
        <a
          className={styles.back}
          href="https://padlhub.ru/group_and_game"
          aria-label="Вернуться назад"
        >
          <span aria-hidden="true">←</span>
          <span>Назад</span>
        </a>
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

      <section className={styles.schedule} aria-label="Расписание тренировок">
        <div className={styles.scheduleTop}>
          <div>
            <p className={styles.sectionKicker}>Расписание</p>
            <h2>Выберите дату</h2>
          </div>
          <p className={styles.weekLabel}>27 июля — 2 августа</p>
        </div>

        <div className={styles.dateScroller}>
          {days.map((day) => {
            const selected = selectedDay === day.id;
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
                  {day.count}{" "}
                  {day.count === 1
                    ? "слот"
                    : day.count < 5
                      ? "слота"
                      : "слотов"}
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
            onClick={refreshSchedule}
            aria-label="Обновить расписание"
            title="Обновить расписание"
          >
            ↻
          </button>
        </div>

        <div className={styles.resultsHeading}>
          <p className={styles.selectedDate}>{formatFullDate(selectedDay)}</p>
          <p className={styles.resultCount} aria-live="polite">
            {visibleTrainings.length}{" "}
            {visibleTrainings.length === 1 ? "тренировка" : "тренировки"}
          </p>
        </div>

        {visibleTrainings.length > 0 ? (
          <div className={styles.cards}>
            {visibleTrainings.map((training) => (
              <article className={styles.trainingCard} key={training.id}>
                <div className={styles.timeBlock}>
                  <p className={styles.time}>{training.time}</p>
                  <p className={styles.duration}>{training.duration}</p>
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
                  <span aria-hidden="true">↗</span>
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
              {selectedTraining.time} · {selectedTraining.duration}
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
                <dd>Осталось {selectedTraining.spots} из 4</dd>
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
