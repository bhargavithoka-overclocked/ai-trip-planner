import { itineraryTotals, type ItineraryDay } from "../itinerary.service";

const day = (totalCost: number): ItineraryDay => ({
  day: 1, title: "Day", theme: "Explore", activities: [], totalCost, highlights: [],
});

describe("itineraryTotals", () => {
  const budget = { flights: 1150, hotels: 900, food: 420, activities: 330 };

  it("keeps the whole trip budget apart from the planned activities", () => {
    const totals = itineraryTotals(budget, 5, [day(25), day(62), day(130), day(62), day(40)]);
    expect(totals.tripBudget).toBe(2800);
    expect(totals.activitiesCost).toBe(319);
    expect(totals.dailyAverage).toBe(560);
  });

  it("handles a trip with no days or no plan yet", () => {
    expect(itineraryTotals(budget, 0, [])).toEqual({ tripBudget: 2800, activitiesCost: 0, dailyAverage: 0 });
  });
});
