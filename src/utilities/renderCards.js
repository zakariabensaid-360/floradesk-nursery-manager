import { createPlantCard } from "../components/createPlantCard";
export function renderCards(plants) {
  const cards = document.getElementById("cards");
  cards.innerHTML = "";

  plants.plants.forEach((plant) => {
    cards.append(createPlantCard(plant));
  });
}