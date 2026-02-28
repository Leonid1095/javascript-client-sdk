/**
 * Тесты для Client.ts uploadFile() — Фаза 1.3
 *
 * Проверяемые проблемы:
 * - Нет проверки res.ok после fetch
 * - Нет обработки ошибок парсинга JSON
 * - Нет проверки размера/типа файла
 */
import { describe, it, expect } from "vitest";

describe("Client.uploadFile() — статический анализ", () => {
  let source: string;

  // Читаем файл один раз
  it("загружает исходный код Client.ts", async () => {
    source = await import("fs").then((fs) =>
      fs.readFileSync(
        new URL("../src/Client.ts", import.meta.url),
        "utf-8",
      ),
    );
    expect(source).toBeDefined();
    expect(source.length).toBeGreaterThan(0);
  });

  it("должен проверять res.ok после fetch в uploadFile", () => {
    // Ищем метод uploadFile и проверяем что есть проверка res.ok
    const uploadSection = source.match(
      /uploadFile[\s\S]*?(?=\n\s{2}\w|\n\s{2}\/\*\*|\n\})/,
    );
    expect(uploadSection).not.toBeNull();

    if (uploadSection) {
      const hasResOkCheck =
        uploadSection[0].includes("res.ok") ||
        uploadSection[0].includes("response.ok") ||
        uploadSection[0].includes(".ok");
      expect(hasResOkCheck).toBe(true);
    }
  });

  it("должен обрабатывать ошибки парсинга JSON", () => {
    const uploadSection = source.match(
      /uploadFile[\s\S]*?(?=\n\s{2}\w|\n\s{2}\/\*\*|\n\})/,
    );
    expect(uploadSection).not.toBeNull();

    if (uploadSection) {
      // Должен быть try-catch вокруг .json() или .catch() на промисе
      const hasErrorHandling =
        uploadSection[0].includes("try") ||
        uploadSection[0].includes("catch");
      expect(hasErrorHandling).toBe(true);
    }
  });
});
