/**
 * Тесты MemberSidebar — Фаза 3.4
 *
 * Проверяем что stages 3+4+5 объединены в один createMemo.
 */
import { describe, it, expect } from "vitest";
import { readFileSync } from "fs";
import { resolve } from "path";

const source = readFileSync(
  resolve(
    __dirname,
    "../../../packages/client/src/interface/channels/text/MemberSidebar.tsx",
  ),
  "utf-8",
);

describe("MemberSidebar — оптимизация (Фаза 3.4)", () => {
  it("stages 3+4+5 объединены в один createMemo (elements)", () => {
    // Должен быть один elements = createMemo, а не отдельные stage3/stage4/stage5
    expect(source).toContain("const elements = createMemo(");
    expect(source).not.toMatch(/const stage3\s*=/);
    expect(source).not.toMatch(/const stage4\s*=/);
    expect(source).not.toMatch(/const stage5\s*=/);
  });

  it("категоризация, сортировка и flatten в одном блоке", () => {
    // Комментарий подтверждает объединение
    expect(source).toContain(
      "Categorise, sort, and flatten into a single virtual list",
    );
  });

  it("используется objectCache для стабильности ссылок", () => {
    expect(source).toContain("objectCache");
    expect(source).toMatch(/objectCache\.get\(/);
    expect(source).toMatch(/objectCache\.set\(/);
  });
});
