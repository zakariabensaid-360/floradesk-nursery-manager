export function createWeatherCard(weather) {
  const isRaining = Boolean(weather.isRaining);
  const isSunny = Boolean(weather.isSunny);

  const stateStyle = isRaining
    ? {
        card: 'border-blue-200 bg-blue-50/30',
        note: 'border-blue-200 bg-blue-50 text-blue-900',
        text: 'Raining weather — skip manual watering and protect delicate pots.',
      }
    : isSunny
      ? {
          card: 'border-amber-200 bg-amber-50/30',
          note: 'border-amber-200 bg-amber-50 text-amber-900',
          text: 'Sunny weather — keep plants under the shadow to prevent leaf burn.',
        }
      : {
          card: 'border-emerald-200 bg-white',
          note: 'border-emerald-100 bg-emerald-50/70 text-emerald-800',
          text: 'Good & regular weather — plants are fine in their normal spot.',
        };

  const card = document.createElement('div');
  card.className = `w-full max-w-md rounded-2xl border p-5 shadow-sm transition-all ${stateStyle.card}`;

  const header = document.createElement('div');
  header.className = 'flex flex-wrap items-center justify-between gap-2';

  const titleGroup = document.createElement('div');

  const subtitle = document.createElement('span');
  subtitle.className = 'text-xs font-medium uppercase tracking-wider text-gray-400';
  subtitle.textContent = 'Current Weather';

  const cityHeading = document.createElement('h3');
  cityHeading.className = 'text-xl font-bold text-gray-900';
  cityHeading.textContent = weather.city;

  titleGroup.appendChild(subtitle);
  titleGroup.appendChild(cityHeading);

  // Badges Container
  const badgesGroup = document.createElement('div');
  badgesGroup.className = 'flex items-center gap-2';

  // Rain Badge
  const rainBadge = document.createElement('span');
  rainBadge.className = isRaining
    ? 'inline-flex items-center gap-1 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700'
    : 'inline-flex items-center gap-1 rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold text-gray-600';
  rainBadge.textContent = isRaining ? 'Raining' : 'No Rain';

  // Sun Badge
  const sunBadge = document.createElement('span');
  sunBadge.className = isSunny
    ? 'inline-flex items-center gap-1 rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700'
    : 'inline-flex items-center gap-1 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600';
  sunBadge.textContent = isSunny ? 'Sunny' : 'No Sun';

  badgesGroup.appendChild(rainBadge);
  badgesGroup.appendChild(sunBadge);

  header.appendChild(titleGroup);
  header.appendChild(badgesGroup);

  // Plant Care Status Banner
  const careNote = document.createElement('p');
  careNote.className = `mt-3 rounded-xl border px-3.5 py-2 text-xs font-medium ${stateStyle.note}`;
  careNote.textContent = stateStyle.text;

  // Bottom Row: Temperature & Wind Speed
  const statsGrid = document.createElement('div');
  statsGrid.className = 'mt-4 grid grid-cols-2 gap-4 border-t border-gray-100 pt-4';

  // Temperature Block
  const tempBlock = document.createElement('div');
  const tempLabel = document.createElement('span');
  tempLabel.className = 'text-xs text-gray-400';
  tempLabel.textContent = 'Temperature';

  const tempValue = document.createElement('p');
  tempValue.className = 'text-2xl font-extrabold text-gray-900';
  tempValue.textContent = `${Math.round(weather.temperature)}°C`;

  tempBlock.appendChild(tempLabel);
  tempBlock.appendChild(tempValue);

  // Wind Speed Block
  const windBlock = document.createElement('div');
  const windLabel = document.createElement('span');
  windLabel.className = 'text-xs text-gray-400';
  windLabel.textContent = 'Wind Speed';

  const windValue = document.createElement('p');
  windValue.className = 'text-2xl font-extrabold text-gray-900';
  windValue.textContent = `${weather.windSpeed} `;

  const windUnit = document.createElement('span');
  windUnit.className = 'text-sm font-medium text-gray-500';
  windUnit.textContent = 'km/h';

  windValue.appendChild(windUnit);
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

export default createWeatherCard;