import { getDeals } from "@core/dealEngine";

export async function optimizeBuild(budget: number) {
  const deals = await getDeals();

  const sorted = deals.sort((a, b) =>
    b.discount - a.discount
  );

  const build = {
    wheelbase: null,
    rig: null,
    gpu: null,
    cpu: null
  };

  let total = 0;

  for (const d of sorted) {
    if (!build[d.category] && total + d.price <= budget) {
      build[d.category] = d;
      total += d.price;
    }
  }

  return { build, total };
}
