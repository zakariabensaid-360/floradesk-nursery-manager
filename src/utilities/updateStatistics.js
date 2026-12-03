export function updateStatistics(plants) {
  const stats = plants.plants.reduce(
    (acc, plant) => {
      acc.totalSpecies++;
      acc.totalUnits += Number(plant.quantity) || 0;

      if (Number(plant.quantity) <= 5) {
        acc.criticalStock++;
      }

      acc.inventoryValue +=
        (Number(plant.quantity) || 0) * (Number(plant.price) || 0);

      return acc;
    },
    {
      totalSpecies: 0,
      totalUnits: 0,
      criticalStock: 0,
      inventoryValue: 0,
    }
  );

  document.getElementById("stat-total-species").textContent =
    stats.totalSpecies;

  document.getElementById("stat-total-units").textContent =
    stats.totalUnits;

  document.getElementById("stat-critical-stock").textContent =
    stats.criticalStock;

  document.getElementById("stat-inventory-value").textContent =
    stats.inventoryValue.toFixed(2) + " DH";
}