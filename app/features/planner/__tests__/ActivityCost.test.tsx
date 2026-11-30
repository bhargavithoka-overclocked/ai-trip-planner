import { render, screen } from "@testing-library/react";
import { ActivityCost } from "../ActivityCost";

describe("ActivityCost", () => {
  it("shows the price of a paid activity", () => {
    render(<ActivityCost cost={25} />);
    expect(screen.getByText("Cost: $25")).toBeInTheDocument();
  });

  it("says Free instead of a stray 0", () => {
    const { container } = render(<ActivityCost cost={0} />);
    expect(screen.getByText("Free")).toBeInTheDocument();
    expect(container.textContent).not.toBe("0");
  });

  it("shows nothing when there is no cost", () => {
    const { container } = render(<ActivityCost />);
    expect(container).toBeEmptyDOMElement();
  });
});
