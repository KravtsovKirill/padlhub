import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { readFile, readdir } from "node:fs/promises";
import test from "node:test";

const buildDirectory = new URL("../dist/", import.meta.url);
const require = createRequire(import.meta.url);

test("production build contains the application entry point", async () => {
  const html = await readFile(new URL("index.html", buildDirectory), "utf8");

  assert.match(html, /<html lang="ru">/);
  assert.match(html, /<div id="root"><\/div>/);
  assert.match(html, /Первые пробные тренировки — Падл хАБ/);
  assert.match(html, /\/assets\/index-[^"]+\.js/);
});

test("production bundle contains the schedule interface", async () => {
  const assetDirectory = new URL("assets/", buildDirectory);
  const assets = await readdir(assetDirectory);
  const scripts = assets.filter((file) => file.endsWith(".js"));

  assert.ok(scripts.length > 0, "JavaScript bundle was not created");

  const bundle = (
    await Promise.all(
      scripts.map((file) => readFile(new URL(file, assetDirectory), "utf8")),
    )
  ).join("\n");

  assert.match(bundle, /Первые пробные/);
  assert.match(bundle, /Выберите дату/);
  assert.match(bundle, /Как всё пройдёт\?/);
  assert.match(bundle, /Обновить расписание/);
  assert.match(bundle, /Загружаем расписание/);
  assert.match(bundle, /\/api/);
  assert.doesNotMatch(bundle, /Антон Селезнёв/);
});

test("API seed creates a seven-day training schedule", () => {
  const { createTrainingSeed } = require(
    "../server/dist/trainings/training.seed.js",
  );
  const schedule = createTrainingSeed(new Date("2026-07-27T12:00:00Z"));

  assert.equal(schedule.length, 16);
  assert.equal(schedule[0].date, "2026-07-27");
  assert.equal(schedule.at(-1).date, "2026-08-02");
  assert.ok(schedule.every((training) => training.capacity === 4));
});

test("API service builds a MongoDB filter and returns public data", async () => {
  const { TrainingsService } = require(
    "../server/dist/trainings/trainings.service.js",
  );
  let receivedFilter;
  const documents = [
    {
      _id: { toString: () => "training-id" },
      seedKey: "trial-01",
      date: "2026-07-27",
      time: "10:00",
      city: "Москва",
    },
  ];
  const model = {
    find(filter) {
      receivedFilter = filter;
      return {
        sort() {
          return {
            lean() {
              return {
                exec: async () => documents,
              };
            },
          };
        },
      };
    },
  };
  const service = new TrainingsService(model);
  const result = await service.findAll({
    from: "2026-07-27",
    to: "2026-08-02",
    city: "Москва",
  });

  assert.deepEqual(receivedFilter, {
    date: { $gte: "2026-07-27", $lte: "2026-08-02" },
    city: "Москва",
  });
  assert.deepEqual(result, [
    {
      id: "training-id",
      date: "2026-07-27",
      time: "10:00",
      city: "Москва",
    },
  ]);
});
