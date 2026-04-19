export const getTravelIntelligence = (country) => {
  const sub = country.subregion || '';
  
  // Best time logic based on broad regional climate systems
  let bestTime = "Year-round depending on the specific region.";
  if (sub.includes("Northern Europe") || sub.includes("Western Europe") || sub.includes("Northern America")) {
    bestTime = "June to September (Summer months generally offer the best, warmest weather).";
  } else if (sub.includes("Southern Europe")) {
    bestTime = "April to June, or September to October (Favorable weather avoiding the mid-summer extreme heat and crowds).";
  } else if (sub.includes("South-Eastern Asia") || sub.includes("Southern Asia")) {
    bestTime = "November to February (During the cooler dry season).";
  } else if (sub.includes("Caribbean") || sub.includes("Central America")) {
    bestTime = "December to April (Excellent beach weather, avoiding the autumn hurricane season).";
  } else if (sub.includes("South America")) {
    bestTime = "September to November (Spring) or March to May (Autumn).";
  } else if (sub.includes("Australia")) {
    bestTime = "September to November or March to May (Shoulder seasons).";
  } else if (sub.includes("Northern Africa") || sub.includes("Western Asia")) {
    bestTime = "October to April (Avoids the blistering peak summer temperatures).";
  }
  
  // Visa logic approximation
  let visa = "Standard Tourist Visas are generally evaluated depending on your passport origin. Many countries offer E-Visas or Visa-on-Arrival accommodations for tourism varying between 30 to 90 days. Check your local government travel advisories for exact documentation mandates.";
  if (sub.includes("Europe")) {
    visa = "Schengen Visa rules typically apply. Visa-free entry for up to 90 days is available for eligible passports (USA, UK, CAN, AUS, etc.). ETIAS may be required soon.";
  }
  
  // Dynamic Local Tips
  const language = country.languages ? Object.values(country.languages)[0] : "the local language";
  const currencyName = country.currencies ? Object.values(country.currencies)[0].name : "the local currency";
  
  const tips = [
    `Language: Learn a few basic conversational phrases in ${language} to connect warmly with locals.`,
    `Finance: Always carry some cash in ${currencyName} as smaller vendors, transport, and markets usually do not accept international cards.`,
    `Culture: Observe local etiquette, dress modestly if visiting religious sites, and respect the cultural customs in ${country.name.common}.`,
    `Safety: Keep digital copies of your passport, booking reservations, and visa documents backed up on your phone.`,
    `Preparation: Emergency infrastructure levels vary. Travel health insurance is strongly recommended regardless of destination.`
  ];
  
  return { bestTime, visa, tips };
};
