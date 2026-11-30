type ActivityCostProps = {
  cost?: number;
};

// `{cost && ...}` printed a stray "0" for free activities, so free ones say so instead.
export function ActivityCost({ cost }: ActivityCostProps) {
  if (typeof cost !== "number" || Number.isNaN(cost)) return null;
  return <p className="text-xs text-violet-300">{cost > 0 ? `Cost: $${cost}` : "Free"}</p>;
}
