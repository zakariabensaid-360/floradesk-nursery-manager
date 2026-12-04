export function createPlantCard(plant) {
  const card = document.createElement("article");
  card.dataset.id = plant.id;
  card.className =
    "relative flex flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm transition hover:shadow-md";

  const img = document.createElement("img");
  img.src = plant.image;
  img.alt = plant.name;
  img.className = "h-48 w-full object-cover bg-stone-100";

  const body = document.createElement("div");
  body.className = "flex flex-1 flex-col p-4";

  const title = document.createElement("h3");
  title.textContent = plant.name;
  title.className = "text-lg font-semibold text-stone-900 leading-snug";

  const sci = document.createElement("p");
  sci.textContent = plant.scientificName;
  sci.className = "text-sm italic text-stone-500 mb-2";

  const details = document.createElement("p");
  details.textContent = `${plant.category} · ${plant.exposition} · ${plant.watering}`;
  details.className =
    "rounded-lg bg-emerald-50/80 px-2.5 py-1.5 text-xs font-medium text-emerald-900 mb-3";

  const stockInfo = document.createElement("p");
  stockInfo.textContent = `${plant.price} DH — Stock: ${plant.quantity}`;
  stockInfo.className = "mt-auto text-sm font-semibold text-stone-800 mb-4";

  const actions = document.createElement("div");
  actions.className = "flex items-center justify-end gap-2 pt-3 border-t border-stone-100";

  const editBtn = document.createElement("button");
  editBtn.type = "button";
  editBtn.dataset.action = "edit";
  editBtn.textContent = "Edit";
  editBtn.className =
    "rounded-lg border border-stone-300 bg-white px-3 py-1.5 text-xs font-medium text-stone-700 transition hover:bg-stone-50 focus:outline-none focus:ring-2 focus:ring-emerald-500/40 cursor-pointer";

  const deleteBtn = document.createElement("button");
  deleteBtn.type = "button";
  deleteBtn.dataset.action = "delete";
  deleteBtn.textContent = "Delete";
  deleteBtn.className =
    "rounded-lg bg-red-600 px-3 py-1.5 text-xs font-medium text-white transition hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500/40 cursor-pointer";

  card.appendChild(img);

  if (Number(plant.quantity) <= 5) {
    const badge = document.createElement("span");
    badge.textContent = "Critical stock";
    badge.className =
      "absolute top-3 right-3 rounded-full bg-amber-500 px-2.5 py-1 text-xs font-semibold text-white shadow-sm";
    card.appendChild(badge);
  }

  body.appendChild(title);
  body.appendChild(sci);
  body.appendChild(details);
  body.appendChild(stockInfo);

  actions.appendChild(editBtn);
  actions.appendChild(deleteBtn);
  body.appendChild(actions);

  card.appendChild(body);

  return card;
}