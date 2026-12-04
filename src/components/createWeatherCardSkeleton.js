export function createWeatherCardSkeleton() {
  const card = document.createElement('div');
  card.className = 'w-full max-w-md animate-pulse rounded-2xl border border-gray-200 bg-white p-5 shadow-sm';

  const header = document.createElement('div');
  header.className = 'flex flex-wrap items-center justify-between gap-2';

  const titleGroup = document.createElement('div');
  titleGroup.className = 'space-y-1.5';

  const subtitle = document.createElement('div');
  subtitle.className = 'h-3 w-24 rounded bg-gray-200';

  const cityHeading = document.createElement('div');
  cityHeading.className = 'h-6 w-32 rounded-md bg-gray-200';

  titleGroup.appendChild(subtitle);
  titleGroup.appendChild(cityHeading);

  // Badges Container
  const badgesGroup = document.createElement('div');
  badgesGroup.className = 'flex items-center gap-2';

  const rainBadge = document.createElement('div');
  rainBadge.className = 'h-6 w-16 rounded-full bg-gray-200';

  const sunBadge = document.createElement('div');
  sunBadge.className = 'h-6 w-14 rounded-full bg-gray-200';

  badgesGroup.appendChild(rainBadge);
  badgesGroup.appendChild(sunBadge);

  header.appendChild(titleGroup);
  header.appendChild(badgesGroup);

  // Plant Care Status Banner
  const careNote = document.createElement('div');
  careNote.className = 'mt-3 h-8 w-full rounded-xl bg-gray-100';

  // Bottom Row: Temperature & Wind Speed
  const statsGrid = document.createElement('div');
  statsGrid.className = 'mt-4 grid grid-cols-2 gap-4 border-t border-gray-100 pt-4';

  // Temperature Block
  const tempBlock = document.createElement('div');
  tempBlock.className = 'space-y-1.5';

  const tempLabel = document.createElement('div');
  tempLabel.className = 'h-3 w-20 rounded bg-gray-200';

  const tempValue = document.createElement('div');
  tempValue.className = 'h-8 w-16 rounded-md bg-gray-200';

  tempBlock.appendChild(tempLabel);
  tempBlock.appendChild(tempValue);

  // Wind Speed Block
  const windBlock = document.createElement('div');
  windBlock.className = 'space-y-1.5';

  const windLabel = document.createElement('div');
  windLabel.className = 'h-3 w-20 rounded bg-gray-200';

  const windValue = document.createElement('div');
  windValue.className = 'h-8 w-20 rounded-md bg-gray-200';

  windBlock.appendChild(windLabel);
  windBlock.appendChild(windValue);

  statsGrid.appendChild(tempBlock);
  statsGrid.appendChild(windBlock);

  // Assemble Card
  card.appendChild(header);
  card.appendChild(careNote);
  card.appendChild(statsGrid);

  return card;
}

export default createWeatherCardSkeleton;