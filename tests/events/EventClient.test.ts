/**
 * Тесты для EventClient.ts — Фаза 1.2
 *
 * Проверяемые баги:
 * - clearInterval() вместо clearTimeout() (строки 196, 221)
 * - pongTimeout вместо connectTimeout (строка 156)
 * - Строковые исключения вместо new Error() (строки 234, 274, 279, 285)
 */
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";

describe("EventClient", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  describe("Баг A: clearTimeout vs clearInterval", () => {
    it("должен использовать clearTimeout для setTimeout reference при успешном подключении", async () => {
      // После исправления: clearTimeout(this.#connectTimeoutReference)
      // вместо clearInterval(this.#connectTimeoutReference)
      //
      // Верификация:
      // 1. Читаем EventClient.ts строки 196, 221
      // 2. Убеждаемся что используется clearTimeout
      const source = await import("fs").then((fs) =>
        fs.readFileSync(
          new URL("../../src/events/EventClient.ts", import.meta.url),
          "utf-8",
        ),
      );

      const clearIntervalCalls = (
        source.match(/clearInterval\(this\.#connectTimeoutReference\)/g) || []
      ).length;
      const clearTimeoutCalls = (
        source.match(/clearTimeout\(this\.#connectTimeoutReference\)/g) || []
      ).length;

      expect(clearIntervalCalls).toBe(0);
      expect(clearTimeoutCalls).toBeGreaterThan(0);
    });
  });

  describe("Баг B: connectTimeout использует правильное значение", () => {
    it("должен использовать connectTimeout, а не pongTimeout для таймаута подключения", async () => {
      // Строка 156: должно быть this.options.connectTimeout * 1e3
      // а не this.options.pongTimeout * 1e3
      const source = await import("fs").then((fs) =>
        fs.readFileSync(
          new URL("../../src/events/EventClient.ts", import.meta.url),
          "utf-8",
        ),
      );

      // Ищем паттерн setTimeout с connectTimeoutReference
      // Он должен использовать connectTimeout, а не pongTimeout
      const connectTimeoutBlock = source.match(
        /connectTimeoutReference\s*=\s*setTimeout\([^)]*\)\s*=>\s*\{[^}]*\}\s*,\s*this\.options\.(\w+)/s,
      );

      expect(connectTimeoutBlock).not.toBeNull();
      if (connectTimeoutBlock) {
        expect(connectTimeoutBlock[1]).toBe("connectTimeout");
      }
    });
  });

  describe("Баг C: Строковые исключения → new Error()", () => {
    it("не должен содержать строковых throw (throw 'string')", async () => {
      const source = await import("fs").then((fs) =>
        fs.readFileSync(
          new URL("../../src/events/EventClient.ts", import.meta.url),
          "utf-8",
        ),
      );

      // Ищем throw "..." или throw '...' или throw `...`
      const stringThrows = source.match(/throw\s+["'`][^"'`]*["'`]/g) || [];

      expect(stringThrows).toEqual([]);
    });

    it("все throw должны использовать new Error()", async () => {
      const source = await import("fs").then((fs) =>
        fs.readFileSync(
          new URL("../../src/events/EventClient.ts", import.meta.url),
          "utf-8",
        ),
      );

      const allThrows = source.match(/throw\s+[^;]+/g) || [];
      for (const throwStatement of allThrows) {
        expect(throwStatement).toMatch(/throw\s+new\s+Error\(/);
      }
    });
  });
});
