import { createPlantCard } from "../components/createPlantCard";
export function renderCards(plants) {
  const cards = document.getElementById("cards");
  cards.innerHTML = "";
if (plants.plants.length === 0) {
  cards.replaceChildren();

  const emptyBox = document.createElement("div");
  emptyBox.className =
    "col-span-full rounded-xl border border-dashed border-gray-300 bg-gray-50 px-4 py-12 text-center";

  const title = document.createElement("p");
  title.className = "text-base font-semibold text-gray-800";
  title.textContent = "No plants match your search.";

  const hint = document.createElement("p");
  hint.className = "mt-1 text-sm text-gray-500";
  hint.textContent = "Try adjusting your search term or filters.";

  emptyBox.append(title, hint);
  cards.appendChild(emptyBox);
  return;
}
  plants.plants.forEach((plant) => {
    cards.append(createPlantCard(plant));
  });
}