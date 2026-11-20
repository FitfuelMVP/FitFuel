const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');

menuToggle?.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});
mainNav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  mainNav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
}));

const form = document.getElementById('fuelForm');
const recommendation = document.getElementById('recommendation');

const tips = {
  sport: {
    football: 'Bei Fußball wechseln sich intensive Belastungen und kurze Erholungsphasen ab. Eine abwechslungsreiche Ernährung und ausreichend Flüssigkeit können dich im Trainingsalltag unterstützen.',
    gym: 'Beim Krafttraining sind regelmäßige Mahlzeiten mit Kohlenhydraten und Protein hilfreich, um Training und Regeneration sinnvoll zu begleiten.',
    running: 'Beim Laufen kommt es auf eine passende Energieversorgung und eine gute Flüssigkeitsroutine an – besonders bei längeren Einheiten.',
    cycling: 'Beim Radfahren können leicht verdauliche Energiequellen vor längeren Einheiten und eine passende Flüssigkeitszufuhr sinnvoll sein.',
    other: 'Orientiere deine Ernährung an Dauer und Intensität deiner Aktivität. Eine ausgewogene Mahlzeitenstruktur ist ein guter Start.'
  },
  goal: {
    performance: 'Setze auf regelmäßige Mahlzeiten, ausreichend Kohlenhydrate als Energiequelle und eine abwechslungsreiche Auswahl an Lebensmitteln.',
    muscle: 'Plane proteinreiche Lebensmittel über den Tag verteilt und kombiniere sie mit ausreichend Energie aus vielfältigen Lebensmitteln.',
    balance: 'Starte mit einer einfachen Teller-Balance: Gemüse oder Obst, eine Proteinquelle und eine sättigende Beilage.',
    energy: 'Achte auf regelmäßige Mahlzeiten, ausreichend trinken und Snacks, die dich über längere Tage hinweg gut versorgen.'
  }
};
const mealTips = {
  pre: ['Vor dem Training: eine leicht verdauliche Mahlzeit oder Snack mit Kohlenhydraten, zum Beispiel Banane und Haferflocken.', 'Vermeide unmittelbar vor einer intensiven Einheit sehr große oder schwer verdauliche Mahlzeiten.'],
  post: ['Nach dem Training: kombiniere eine Proteinquelle mit Kohlenhydraten, zum Beispiel Reis mit Gemüse und Hähnchen, Tofu oder Hülsenfrüchten.', 'Trinke Wasser und plane deine Mahlzeit so, dass sie zu deinem Tagesablauf passt.'],
  daily: ['Für den Alltag: plane grob deine Mahlzeiten und halte einfache Optionen bereit, beispielsweise Obst, Joghurt, Nüsse oder belegte Vollkornbrote.', 'Eine abwechslungsreiche Auswahl über den Tag ist wichtiger als Perfektion bei jeder einzelnen Mahlzeit.']
};
const sportNames = {football:'Fußball',gym:'Fitness / Krafttraining',running:'Laufen',cycling:'Radfahren',other:'Andere Sportart'};
const goalNames = {performance:'Leistung verbessern',muscle:'Muskelaufbau',balance:'Ausgewogener essen',energy:'Mehr Energie im Alltag'};
form?.addEventListener('submit', (event) => {
  event.preventDefault();
  const sport = document.getElementById('sport').value;
  const goal = document.getElementById('goal').value;
  const activity = document.getElementById('activity').value;
  const meal = document.getElementById('meal').value;
  const frequency = activity === '5+' ? 'Bei deinem häufigen Training ist es besonders sinnvoll, regelmäßige Mahlzeiten und Erholung bewusst einzuplanen.' : activity === '1-2' ? 'Auch bei ein bis zwei Einheiten pro Woche lohnt es sich, Ernährung und Bewegung als Routine zu betrachten.' : 'Mit drei bis vier Einheiten pro Woche kann eine verlässliche Essensroutine helfen, Training und Alltag zu verbinden.';
  recommendation.innerHTML = `
    <div class="recommendation-result">
      <span class="result-chip">DEIN FITFUEL-IMPULS</span>
      <h3>${sportNames[sport]} · ${goalNames[goal]}</h3>
      <p>${tips.sport[sport]}</p>
      <p>${tips.goal[goal]}</p>
      <ul>${mealTips[meal].map(tip => `<li>${tip}</li>`).join('')}</ul>
      <p style="margin-top:12px">${frequency}</p>
      <small style="color:#718075;display:block;margin-top:12px">Allgemeine Inspiration – kein medizinischer oder individuell berechneter Ernährungsplan.</small>
    </div>`;
  recommendation.scrollIntoView({behavior:'smooth',block:'nearest'});
});
