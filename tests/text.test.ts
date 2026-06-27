import { describe, expect, test } from "vitest";
import {
  autoLineBreak,
  clampText,
  estimateTextWidth,
  getResponsiveFontSize,
  splitChineseText,
  warnIfTextTooLong
} from "../src/utils/text";
import { getNavigatorTitleFontSize } from "../src/components/layout/LeftNavigator";

describe("text utilities", () => {
  test("clamps long Chinese text with an ellipsis", () => {
    expect(clampText("广州是一线城市里对普通文科生最友好的选择之一", 12)).toBe(
      "广州是一线城市里对普通文..."
    );
  });

  test("splits Chinese, English and numbers into renderable tokens", () => {
    expect(splitChineseText("广州AI2026")).toEqual(["广", "州", "AI", "2026"]);
  });

  test("estimates Chinese text wider than narrow latin text at the same font size", () => {
    expect(estimateTextWidth("广州", 40)).toBeGreaterThan(estimateTextWidth("AI", 40));
  });

  test("breaks long text into bounded lines", () => {
    const lines = autoLineBreak("广州是一线城市里对普通文科生最友好的选择之一", {
      fontSize: 32,
      maxWidth: 220,
      maxLines: 3
    });

    expect(lines.length).toBeLessThanOrEqual(3);
    expect(lines.join("").length).toBeGreaterThan(8);
  });

  test("balances two-line Chinese key points to avoid orphan words", () => {
    const lines = autoLineBreak("城市不是越大越好，而是要和专业、产业、家庭承受力匹配。", {
      fontSize: 30,
      maxWidth: 798,
      maxLines: 2,
      balanceLines: true
    });

    expect(lines).toHaveLength(2);
    expect(lines[1].length).toBeGreaterThan(8);
    expect(lines.join("")).toBe("城市不是越大越好，而是要和专业、产业、家庭承受力匹配。");
  });

  test("reduces font size until text fits the target width", () => {
    expect(
      getResponsiveFontSize("普通高分文科生最推荐的一线城市", {
        maxWidth: 360,
        maxFontSize: 48,
        minFontSize: 28
      })
    ).toBeLessThan(48);
  });

  test("shrinks long navigator labels instead of relying on ellipsis", () => {
    expect(getNavigatorTitleFontSize("这是最容易捡到行业红利的区间")).toBeLessThan(24);
  });

  test("warns with field paths when text is too long", () => {
    const warnings = warnIfTextTooLong([
      {
        path: "sections[0].items[0].keyPoint",
        value: "广州是一线城市里对普通文科生最友好的选择之一，尤其适合想留在珠三角发展的家庭",
        maxLength: 24
      }
    ]);

    expect(warnings[0]).toContain("sections[0].items[0].keyPoint");
  });
});
