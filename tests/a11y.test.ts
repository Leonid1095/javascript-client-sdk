/**
 * Тесты Accessibility — Фаза 3.3
 *
 * Проверяем что интерактивные элементы используют button, а не div.
 */
import { describe, it, expect } from "vitest";
import { readFileSync } from "fs";
import { resolve } from "path";

const UI_PATH = resolve(
  __dirname,
  "../../../packages/client/components/ui/components/features/messaging/elements",
);

describe("Accessibility — MessageToolbar", () => {
  const source = readFileSync(
    resolve(UI_PATH, "MessageToolbar.tsx"),
    "utf-8",
  );

  it("не содержит <div onClick> (должны быть <button>)", () => {
    const divOnClicks = source.match(/<div[^>]*onClick/g) || [];
    expect(divOnClicks).toEqual([]);
  });

  it("все интерактивные элементы имеют aria-label", () => {
    const buttons = source.match(/<button[^>]*>/g) || [];
    expect(buttons.length).toBeGreaterThan(0);

    for (const btn of buttons) {
      expect(btn).toContain("aria-label");
    }
  });

  it("не содержит TODO a11y комментария (уже исправлено)", () => {
    expect(source).not.toContain("todo: a11y");
  });
});

describe("Accessibility — Reactions", () => {
  const source = readFileSync(resolve(UI_PATH, "Reactions.tsx"), "utf-8");

  it("ReactionBase использует button, а не div", () => {
    expect(source).toMatch(/ReactionBase\s*=\s*styled\("button"/);
  });

  it("кнопка добавления реакции имеет aria-label", () => {
    expect(source).toContain('aria-label="Добавить реакцию"');
  });

  it("не содержит кликабельных div без role", () => {
    // Ищем <div ... onClick> без role="button"
    const divOnClicks = (source.match(/<div[^>]*onClick[^>]*>/g) || []).filter(
      (match) => !match.includes("role="),
    );
    expect(divOnClicks).toEqual([]);
  });
});
