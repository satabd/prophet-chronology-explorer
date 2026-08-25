import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Explorer } from "./Explorer";
import { LocaleProvider } from "./LocaleProvider";
import { SiteHeader } from "./SiteHeader";

const renderExplorer = () => render(<LocaleProvider><SiteHeader /><Explorer /></LocaleProvider>);

describe("Explorer", () => {
  it("switches models and updates the candidate birth event", () => {
    renderExplorer();

    expect(screen.getByRole("button", { name: /571 CE/i })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("tab", { name: /Nasi/i }));
    expect(screen.getByRole("button", { name: /569 CE/i })).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /571 CE/i })).not.toBeInTheDocument();
  });

  it("opens a source-linked detail panel when an event is selected", () => {
    renderExplorer();

    fireEvent.click(screen.getByRole("button", { name: /Hijrah/i }));
    expect(screen.getByRole("heading", { name: /Hijrah to Madinah/i })).toBeInTheDocument();
    expect(screen.getByText(/Primary and early historical anchors/i)).toBeInTheDocument();
  });

  it("switches the interface direction to Arabic", () => {
    renderExplorer();

    fireEvent.click(screen.getByRole("button", { name: "العربية" }));
    expect(screen.getByTestId("explorer")).toHaveAttribute("dir", "rtl");
    expect(screen.getByText("مختبر زمني تفاعلي")).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "مستكشف الخط الزمني" })).toBeInTheDocument();
    expect(screen.getByText("الحدث المحدد")).toBeInTheDocument();
    expect(screen.getByText("من المصدر إلى النموذج")).toBeInTheDocument();
    expect(screen.queryByText("Timeline explorer")).not.toBeInTheDocument();
    expect(screen.queryByText("SELECTED EVENT")).not.toBeInTheDocument();
    expect(screen.queryByText("Strong anchor")).not.toBeInTheDocument();
  });
});
