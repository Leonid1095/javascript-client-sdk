/**
 * Тесты Error Boundaries — Фаза 2.4
 *
 * Проверяем что критические компоненты обёрнуты в ErrorBoundary.
 */
import { describe, it, expect } from "vitest";
import { readFileSync } from "fs";
import { resolve } from "path";

const CLIENT_SRC = resolve(__dirname, "../../../packages/client/src");

describe("Error Boundaries в критических компонентах", () => {
  it("TextChannel.tsx оборачивает Messages в ErrorBoundary", () => {
    const source = readFileSync(
      resolve(CLIENT_SRC, "interface/channels/text/TextChannel.tsx"),
      "utf-8",
    );

    expect(source).toContain("ErrorBoundary");
    expect(source).toContain("ErrorFallback");
    // Проверяем что Messages внутри ErrorBoundary
    const ebIndex = source.indexOf("<ErrorBoundary");
    const msgIndex = source.indexOf("<Messages");
    expect(ebIndex).toBeLessThan(msgIndex);
  });

  it("TextChannel.tsx оборачивает MessageComposition в ErrorBoundary", () => {
    const source = readFileSync(
      resolve(CLIENT_SRC, "interface/channels/text/TextChannel.tsx"),
      "utf-8",
    );

    // Должно быть 2+ ErrorBoundary: для Messages и для MessageComposition
    const ebCount = (source.match(/<ErrorBoundary/g) || []).length;
    expect(ebCount).toBeGreaterThanOrEqual(2);
  });

  it("Sidebar.tsx оборачивает ServerSidebar в ErrorBoundary", () => {
    const source = readFileSync(
      resolve(CLIENT_SRC, "interface/Sidebar.tsx"),
      "utf-8",
    );

    expect(source).toContain("ErrorBoundary");
    expect(source).toContain("ErrorFallback");
    const ebIndex = source.indexOf("<ErrorBoundary");
    const ssIndex = source.indexOf("<ServerSidebar");
    expect(ebIndex).toBeLessThan(ssIndex);
  });

  it("ErrorFallback компонент содержит data-testid для E2E", () => {
    const source = readFileSync(
      resolve(
        CLIENT_SRC,
        "../components/ui/components/design/ErrorFallback.tsx",
      ),
      "utf-8",
    );

    expect(source).toContain('data-testid="error-fallback"');
    expect(source).toContain('data-testid="error-retry"');
  });
});
