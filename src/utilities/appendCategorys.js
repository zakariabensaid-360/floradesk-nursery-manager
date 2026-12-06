const cards = document.getElementById("cards");
const PlantCatg = document.getElementById("sort-catg");
const seenCategories = new Set();

export function appendCategorys(plants) {
    plants.forEach((p) => {
  const category = p.category?.trim();
  if (!category || seenCategories.has(category)) return;
  seenCategories.add(category);
  const option = document.createElement("option");
  option.value = category;
  option.textContent = category;
  PlantCatg.append(option);
});
}
