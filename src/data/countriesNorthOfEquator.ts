export interface Country {
  name: string;
  code: string;
  latitude: number;
  longitude: number;
  region: string;
  subregion?: string;
}

export const countriesNorthOfEquator: Country[] = [
  // Europe
  { name: "Albanie", code: "ALB", latitude: 41.1533, longitude: 20.1683, region: "Europe", subregion: "Southern Europe" },
  { name: "Allemagne", code: "DEU", latitude: 51.1657, longitude: 10.4515, region: "Europe", subregion: "Western Europe" },
  { name: "Andorre", code: "AND", latitude: 42.5, longitude: 1.5, region: "Europe", subregion: "Southern Europe" },
  { name: "Autriche", code: "AUT", latitude: 47.3333, longitude: 13.3333, region: "Europe", subregion: "Western Europe" },
  { name: "Belgique", code: "BEL", latitude: 50.8333, longitude: 4, region: "Europe", subregion: "Western Europe" },
  { name: "Biélorussie", code: "BLR", latitude: 53, longitude: 28, region: "Europe", subregion: "Eastern Europe" },
  { name: "Bosnie-Herzégovine", code: "BIH", latitude: 44, longitude: 18, region: "Europe", subregion: "Southern Europe" },
  { name: "Bulgarie", code: "BGR", latitude: 43, longitude: 25, region: "Europe", subregion: "Eastern Europe" },
  { name: "Croatie", code: "HRV", latitude: 45.1667, longitude: 15.5, region: "Europe", subregion: "Southern Europe" },
  { name: "Danemark", code: "DNK", latitude: 56, longitude: 10, region: "Europe", subregion: "Northern Europe" },
  { name: "Espagne", code: "ESP", latitude: 40, longitude: -4, region: "Europe", subregion: "Southern Europe" },
  { name: "Estonie", code: "EST", latitude: 59, longitude: 26, region: "Europe", subregion: "Northern Europe" },
  { name: "Finlande", code: "FIN", latitude: 64, longitude: 26, region: "Europe", subregion: "Northern Europe" },
  { name: "France", code: "FRA", latitude: 46, longitude: 2, region: "Europe", subregion: "Western Europe" },
  { name: "Grèce", code: "GRC", latitude: 39, longitude: 22, region: "Europe", subregion: "Southern Europe" },
  { name: "Hongrie", code: "HUN", latitude: 47, longitude: 20, region: "Europe", subregion: "Eastern Europe" },
  { name: "Irlande", code: "IRL", latitude: 53, longitude: -8, region: "Europe", subregion: "Northern Europe" },
  { name: "Islande", code: "ISL", latitude: 65, longitude: -18, region: "Europe", subregion: "Northern Europe" },
  { name: "Italie", code: "ITA", latitude: 42.8333, longitude: 12.8333, region: "Europe", subregion: "Southern Europe" },
  { name: "Kazakhstan", code: "KAZ", latitude: 48, longitude: 68, region: "Asia", subregion: "Central Asia" },
  { name: "Lettonie", code: "LVA", latitude: 57, longitude: 25, region: "Europe", subregion: "Northern Europe" },
  { name: "Liechtenstein", code: "LIE", latitude: 47.1667, longitude: 9.5333, region: "Europe", subregion: "Western Europe" },
  { name: "Lituanie", code: "LTU", latitude: 56, longitude: 24, region: "Europe", subregion: "Northern Europe" },
  { name: "Luxembourg", code: "LUX", latitude: 49.75, longitude: 6.1667, region: "Europe", subregion: "Western Europe" },
  { name: "Macédoine du Nord", code: "MKD", latitude: 41.8333, longitude: 22, region: "Europe", subregion: "Southern Europe" },
  { name: "Malte", code: "MLT", latitude: 35.8333, longitude: 14.5833, region: "Europe", subregion: "Southern Europe" },
  { name: "Moldavie", code: "MDA", latitude: 47, longitude: 29, region: "Europe", subregion: "Eastern Europe" },
  { name: "Monaco", code: "MCO", latitude: 43.7333, longitude: 7.4, region: "Europe", subregion: "Western Europe" },
  { name: "Monténégro", code: "MNE", latitude: 42, longitude: 19, region: "Europe", subregion: "Southern Europe" },
  { name: "Norvège", code: "NOR", latitude: 62, longitude: 10, region: "Europe", subregion: "Northern Europe" },
  { name: "Pays-Bas", code: "NLD", latitude: 52.5, longitude: 5.75, region: "Europe", subregion: "Western Europe" },
  { name: "Pologne", code: "POL", latitude: 52, longitude: 20, region: "Europe", subregion: "Eastern Europe" },
  { name: "Portugal", code: "PRT", latitude: 39.5, longitude: -8, region: "Europe", subregion: "Southern Europe" },
  { name: "République tchèque", code: "CZE", latitude: 49.75, longitude: 15.5, region: "Europe", subregion: "Eastern Europe" },
  { name: "Roumanie", code: "ROU", latitude: 46, longitude: 25, region: "Europe", subregion: "Eastern Europe" },
  { name: "Royaume-Uni", code: "GBR", latitude: 54, longitude: -2, region: "Europe", subregion: "Northern Europe" },
  { name: "Russie", code: "RUS", latitude: 60, longitude: 100, region: "Europe", subregion: "Eastern Europe" },
  { name: "Serbie", code: "SRB", latitude: 44, longitude: 21, region: "Europe", subregion: "Southern Europe" },
  { name: "Slovaquie", code: "SVK", latitude: 48.6667, longitude: 19.5, region: "Europe", subregion: "Eastern Europe" },
  { name: "Slovénie", code: "SVN", latitude: 46, longitude: 15, region: "Europe", subregion: "Southern Europe" },
  { name: "Suède", code: "SWE", latitude: 62, longitude: 15, region: "Europe", subregion: "Northern Europe" },
  { name: "Suisse", code: "CHE", latitude: 47, longitude: 8, region: "Europe", subregion: "Western Europe" },
  { name: "Ukraine", code: "UKR", latitude: 49, longitude: 32, region: "Europe", subregion: "Eastern Europe" },
  { name: "Vatican", code: "VAT", latitude: 41.9, longitude: 12.45, region: "Europe", subregion: "Southern Europe" },

  // Asie
  { name: "Afghanistan", code: "AFG", latitude: 33, longitude: 65, region: "Asia", subregion: "Southern Asia" },
  { name: "Arabie saoudite", code: "SAU", latitude: 25, longitude: 45, region: "Asia", subregion: "Western Asia" },
  { name: "Arménie", code: "ARM", latitude: 40, longitude: 45, region: "Asia", subregion: "Western Asia" },
  { name: "Azerbaïdjan", code: "AZE", latitude: 40.5, longitude: 47.5, region: "Asia", subregion: "Western Asia" },
  { name: "Bahreïn", code: "BHR", latitude: 26, longitude: 50.55, region: "Asia", subregion: "Western Asia" },
  { name: "Bangladesh", code: "BGD", latitude: 24, longitude: 90, region: "Asia", subregion: "Southern Asia" },
  { name: "Bhoutan", code: "BTN", latitude: 27.5, longitude: 90.5, region: "Asia", subregion: "Southern Asia" },
  { name: "Birmanie", code: "MMR", latitude: 22, longitude: 98, region: "Asia", subregion: "Southeast Asia" },
  { name: "Cambodge", code: "KHM", latitude: 13, longitude: 105, region: "Asia", subregion: "Southeast Asia" },
  { name: "Chine", code: "CHN", latitude: 35, longitude: 105, region: "Asia", subregion: "Eastern Asia" },
  { name: "Chypre", code: "CYP", latitude: 35, longitude: 33, region: "Asia", subregion: "Western Asia" },
  { name: "Corée du Nord", code: "PRK", latitude: 40, longitude: 127, region: "Asia", subregion: "Eastern Asia" },
  { name: "Corée du Sud", code: "KOR", latitude: 37, longitude: 127.5, region: "Asia", subregion: "Eastern Asia" },
  { name: "Émirats arabes unis", code: "ARE", latitude: 24, longitude: 54, region: "Asia", subregion: "Western Asia" },
  { name: "Géorgie", code: "GEO", latitude: 42, longitude: 43.5, region: "Asia", subregion: "Western Asia" },
  { name: "Inde", code: "IND", latitude: 20, longitude: 77, region: "Asia", subregion: "Southern Asia" },
  { name: "Indonésie", code: "IDN", latitude: -5, longitude: 120, region: "Asia", subregion: "Southeast Asia" },
  { name: "Irak", code: "IRQ", latitude: 33, longitude: 44, region: "Asia", subregion: "Western Asia" },
  { name: "Iran", code: "IRN", latitude: 32, longitude: 53, region: "Asia", subregion: "Southern Asia" },
  { name: "Israël", code: "ISR", latitude: 31.5, longitude: 34.75, region: "Asia", subregion: "Western Asia" },
  { name: "Japon", code: "JPN", latitude: 36, longitude: 138, region: "Asia", subregion: "Eastern Asia" },
  { name: "Jordanie", code: "JOR", latitude: 31, longitude: 36, region: "Asia", subregion: "Western Asia" },
  { name: "Koweït", code: "KWT", latitude: 29.3375, longitude: 47.6581, region: "Asia", subregion: "Western Asia" },
  { name: "Laos", code: "LAO", latitude: 18, longitude: 105, region: "Asia", subregion: "Southeast Asia" },
  { name: "Liban", code: "LBN", latitude: 33.8333, longitude: 35.8333, region: "Asia", subregion: "Western Asia" },
  { name: "Malaisie", code: "MYS", latitude: 2.5, longitude: 112.5, region: "Asia", subregion: "Southeast Asia" },
  { name: "Maldives", code: "MDV", latitude: 3.25, longitude: 73, region: "Asia", subregion: "Southern Asia" },
  { name: "Mongolie", code: "MNG", latitude: 46, longitude: 105, region: "Asia", subregion: "Eastern Asia" },
  { name: "Népal", code: "NPL", latitude: 28, longitude: 84, region: "Asia", subregion: "Southern Asia" },
  { name: "Oman", code: "OMN", latitude: 21, longitude: 57, region: "Asia", subregion: "Western Asia" },
  { name: "Ouzbékistan", code: "UZB", latitude: 41, longitude: 64, region: "Asia", subregion: "Central Asia" },
  { name: "Pakistan", code: "PAK", latitude: 30, longitude: 70, region: "Asia", subregion: "Southern Asia" },
  { name: "Philippines", code: "PHL", latitude: 13, longitude: 122, region: "Asia", subregion: "Southeast Asia" },
  { name: "Qatar", code: "QAT", latitude: 25.5, longitude: 51.25, region: "Asia", subregion: "Western Asia" },
  { name: "Singapour", code: "SGP", latitude: 1.3667, longitude: 103.8, region: "Asia", subregion: "Southeast Asia" },
  { name: "Sri Lanka", code: "LKA", latitude: 7, longitude: 81, region: "Asia", subregion: "Southern Asia" },
  { name: "Syrie", code: "SYR", latitude: 35, longitude: 38, region: "Asia", subregion: "Western Asia" },
  { name: "Tadjikistan", code: "TJK", latitude: 39, longitude: 71, region: "Asia", subregion: "Central Asia" },
  { name: "Thaïlande", code: "THA", latitude: 15, longitude: 100, region: "Asia", subregion: "Southeast Asia" },
  { name: "Timor oriental", code: "TLS", latitude: -8.55, longitude: 125.56, region: "Asia", subregion: "Southeast Asia" },
  { name: "Turkménistan", code: "TKM", latitude: 40, longitude: 60, region: "Asia", subregion: "Central Asia" },
  { name: "Turquie", code: "TUR", latitude: 39, longitude: 35, region: "Asia", subregion: "Western Asia" },
  { name: "Vietnam", code: "VNM", latitude: 16, longitude: 106, region: "Asia", subregion: "Southeast Asia" },
  { name: "Yémen", code: "YEM", latitude: 15, longitude: 48, region: "Asia", subregion: "Western Asia" },

  // Afrique
  { name: "Algérie", code: "DZA", latitude: 36, longitude: 3, region: "Africa", subregion: "Northern Africa" },
  { name: "Bénin", code: "BEN", latitude: 9.5, longitude: 2.25, region: "Africa", subregion: "Western Africa" },
  { name: "Burkina Faso", code: "BFA", latitude: 13, longitude: -2, region: "Africa", subregion: "Western Africa" },
  { name: "Burundi", code: "BDI", latitude: -3.5, longitude: 30, region: "Africa", subregion: "Eastern Africa" },
  { name: "Cameroun", code: "CMR", latitude: 6, longitude: 12, region: "Africa", subregion: "Middle Africa" },
  { name: "Cap-Vert", code: "CPV", latitude: 16, longitude: -24, region: "Africa", subregion: "Western Africa" },
  { name: "Comores", code: "COM", latitude: -12.1667, longitude: 44.25, region: "Africa", subregion: "Eastern Africa" },
  { name: "Congo", code: "COG", latitude: -1, longitude: 15, region: "Africa", subregion: "Middle Africa" },
  { name: "Côte d'Ivoire", code: "CIV", latitude: 8, longitude: -5, region: "Africa", subregion: "Western Africa" },
  { name: "Djibouti", code: "DJI", latitude: 11.5, longitude: 43, region: "Africa", subregion: "Eastern Africa" },
  { name: "Égypte", code: "EGY", latitude: 27, longitude: 30, region: "Africa", subregion: "Northern Africa" },
  { name: "Érythrée", code: "ERI", latitude: 15, longitude: 39, region: "Africa", subregion: "Eastern Africa" },
  { name: "Éthiopie", code: "ETH", latitude: 8, longitude: 38, region: "Africa", subregion: "Eastern Africa" },
  { name: "Gabon", code: "GAB", latitude: -1, longitude: 11.75, region: "Africa", subregion: "Middle Africa" },
  { name: "Gambie", code: "GMB", latitude: 13.4667, longitude: -16.5667, region: "Africa", subregion: "Western Africa" },
  { name: "Ghana", code: "GHA", latitude: 8, longitude: -2, region: "Africa", subregion: "Western Africa" },
  { name: "Guinée", code: "GIN", latitude: 11, longitude: -10, region: "Africa", subregion: "Western Africa" },
  { name: "Guinée-Bissau", code: "GNB", latitude: 12, longitude: -15, region: "Africa", subregion: "Western Africa" },
  { name: "Guinée équatoriale", code: "GNQ", latitude: 2, longitude: 10, region: "Africa", subregion: "Middle Africa" },
  { name: "Kenya", code: "KEN", latitude: 1, longitude: 38, region: "Africa", subregion: "Eastern Africa" },
  { name: "Libéria", code: "LBR", latitude: 6.5, longitude: -9.5, region: "Africa", subregion: "Western Africa" },
  { name: "Libye", code: "LBY", latitude: 25, longitude: 17, region: "Africa", subregion: "Northern Africa" },
  { name: "Madagascar", code: "MDG", latitude: -20, longitude: 47, region: "Africa", subregion: "Eastern Africa" },
  { name: "Mali", code: "MLI", latitude: 17, longitude: -4, region: "Africa", subregion: "Western Africa" },
  { name: "Maroc", code: "MAR", latitude: 32, longitude: -5, region: "Africa", subregion: "Northern Africa" },
  { name: "Maurice", code: "MUS", latitude: -20.2833, longitude: 57.55, region: "Africa", subregion: "Eastern Africa" },
  { name: "Mauritanie", code: "MRT", latitude: 20, longitude: -12, region: "Africa", subregion: "Western Africa" },
  { name: "Mozambique", code: "MOZ", latitude: -18.25, longitude: 35, region: "Africa", subregion: "Eastern Africa" },
  { name: "Namibie", code: "NAM", latitude: -22, longitude: 17, region: "Africa", subregion: "Southern Africa" },
  { name: "Niger", code: "NER", latitude: 16, longitude: 8, region: "Africa", subregion: "Western Africa" },
  { name: "Nigeria", code: "NGA", latitude: 10, longitude: 8, region: "Africa", subregion: "Western Africa" },
  { name: "Ouganda", code: "UGA", latitude: 1, longitude: 32, region: "Africa", subregion: "Eastern Africa" },
  { name: "République centrafricaine", code: "CAF", latitude: 7, longitude: 21, region: "Africa", subregion: "Middle Africa" },
  { name: "République démocratique du Congo", code: "COD", latitude: 0, longitude: 25, region: "Africa", subregion: "Middle Africa" },
  { name: "Rwanda", code: "RWA", latitude: -2, longitude: 30, region: "Africa", subregion: "Eastern Africa" },
  { name: "São Tomé-et-Principe", code: "STP", latitude: 1, longitude: 7, region: "Africa", subregion: "Middle Africa" },
  { name: "Sénégal", code: "SEN", latitude: 14, longitude: -14, region: "Africa", subregion: "Western Africa" },
  { name: "Seychelles", code: "SYC", latitude: -4.5833, longitude: 55.6667, region: "Africa", subregion: "Eastern Africa" },
  { name: "Sierra Leone", code: "SLE", latitude: 8.5, longitude: -11.5, region: "Africa", subregion: "Western Africa" },
  { name: "Somalie", code: "SOM", latitude: 10, longitude: 49, region: "Africa", subregion: "Eastern Africa" },
  { name: "Soudan", code: "SDN", latitude: 15, longitude: 30, region: "Africa", subregion: "Northern Africa" },
  { name: "Soudan du Sud", code: "SSD", latitude: 7, longitude: 30, region: "Africa", subregion: "Eastern Africa" },
  { name: "Tanzanie", code: "TZA", latitude: -6, longitude: 35, region: "Africa", subregion: "Eastern Africa" },
  { name: "Tchad", code: "TCD", latitude: 15, longitude: 19, region: "Africa", subregion: "Middle Africa" },
  { name: "Togo", code: "TGO", latitude: 8, longitude: 1.1667, region: "Africa", subregion: "Western Africa" },
  { name: "Tunisie", code: "TUN", latitude: 34, longitude: 9, region: "Africa", subregion: "Northern Africa" },
  { name: "Zambie", code: "ZMB", latitude: -15, longitude: 30, region: "Africa", subregion: "Eastern Africa" },
  { name: "Zimbabwe", code: "ZWE", latitude: -20, longitude: 30, region: "Africa", subregion: "Eastern Africa" },

  // Amérique du Nord
  { name: "Canada", code: "CAN", latitude: 60, longitude: -95, region: "Americas", subregion: "North America" },
  { name: "États-Unis", code: "USA", latitude: 38, longitude: -97, region: "Americas", subregion: "North America" },
  { name: "Mexique", code: "MEX", latitude: 23, longitude: -102, region: "Americas", subregion: "North America" },

  // Amérique centrale
  { name: "Belize", code: "BLZ", latitude: 17.25, longitude: -88.75, region: "Americas", subregion: "Central America" },
  { name: "Costa Rica", code: "CRI", latitude: 10, longitude: -84, region: "Americas", subregion: "Central America" },
  { name: "El Salvador", code: "SLV", latitude: 13.8333, longitude: -88.9167, region: "Americas", subregion: "Central America" },
  { name: "Guatemala", code: "GTM", latitude: 15.5, longitude: -90.25, region: "Americas", subregion: "Central America" },
  { name: "Honduras", code: "HND", latitude: 15, longitude: -86.5, region: "Americas", subregion: "Central America" },
  { name: "Nicaragua", code: "NIC", latitude: 13, longitude: -85, region: "Americas", subregion: "Central America" },
  { name: "Panama", code: "PAN", latitude: 9, longitude: -80, region: "Americas", subregion: "Central America" },

  // Caraïbes
  { name: "Antigua-et-Barbuda", code: "ATG", latitude: 17.05, longitude: -61.8, region: "Americas", subregion: "Caribbean" },
  { name: "Bahamas", code: "BHS", latitude: 24.25, longitude: -76, region: "Americas", subregion: "Caribbean" },
  { name: "Barbade", code: "BRB", latitude: 13.1667, longitude: -59.5333, region: "Americas", subregion: "Caribbean" },
  { name: "Cuba", code: "CUB", latitude: 21.5, longitude: -80, region: "Americas", subregion: "Caribbean" },
  { name: "Dominique", code: "DMA", latitude: 15.4167, longitude: -61.3333, region: "Americas", subregion: "Caribbean" },
  { name: "Grenade", code: "GRD", latitude: 12.1167, longitude: -61.6667, region: "Americas", subregion: "Caribbean" },
  { name: "Haïti", code: "HTI", latitude: 19, longitude: -72.4167, region: "Americas", subregion: "Caribbean" },
  { name: "Jamaïque", code: "JAM", latitude: 18.25, longitude: -77.5, region: "Americas", subregion: "Caribbean" },
  { name: "République dominicaine", code: "DOM", latitude: 19, longitude: -70.6667, region: "Americas", subregion: "Caribbean" },
  { name: "Saint-Kitts-et-Nevis", code: "KNA", latitude: 17.3333, longitude: -62.75, region: "Americas", subregion: "Caribbean" },
  { name: "Saint-Lucie", code: "LCA", latitude: 13.8833, longitude: -61.1333, region: "Americas", subregion: "Caribbean" },
  { name: "Saint-Vincent-et-les Grenadines", code: "VCT", latitude: 13.25, longitude: -61.2, region: "Americas", subregion: "Caribbean" },
  { name: "Trinité-et-Tobago", code: "TTO", latitude: 11, longitude: -61, region: "Americas", subregion: "Caribbean" },

  // Océanie
  { name: "Fidji", code: "FJI", latitude: -18, longitude: 175, region: "Oceania", subregion: "Melanesia" },
  { name: "Kiribati", code: "KIR", latitude: 1.4167, longitude: 173, region: "Oceania", subregion: "Micronesia" },
  { name: "Marshall", code: "MHL", latitude: 9, longitude: 168, region: "Oceania", subregion: "Micronesia" },
  { name: "Micronésie", code: "FSM", latitude: 6.9167, longitude: 158.25, region: "Oceania", subregion: "Micronesia" },
  { name: "Nauru", code: "NRU", latitude: -0.5333, longitude: 166.9167, region: "Oceania", subregion: "Micronesia" },
  { name: "Palaos", code: "PLW", latitude: 7.5, longitude: 134.5, region: "Oceania", subregion: "Micronesia" },
  { name: "Papouasie-Nouvelle-Guinée", code: "PNG", latitude: -6, longitude: 147, region: "Oceania", subregion: "Melanesia" },
  { name: "Salomon", code: "SLB", latitude: -8, longitude: 159, region: "Oceania", subregion: "Melanesia" },
  { name: "Samoa", code: "WSM", latitude: -13.5833, longitude: -172.3333, region: "Oceania", subregion: "Polynesia" },
  { name: "Tonga", code: "TON", latitude: -20, longitude: -175, region: "Oceania", subregion: "Polynesia" },
  { name: "Tuvalu", code: "TUV", latitude: -8, longitude: 178, region: "Oceania", subregion: "Polynesia" },
  { name: "Vanuatu", code: "VUT", latitude: -16, longitude: 167, region: "Oceania", subregion: "Melanesia" }
];

// Fonction utilitaire pour filtrer les pays par région
export const getCountriesByRegion = (region: string): Country[] => {
  return countriesNorthOfEquator.filter(country => country.region === region);
};

// Fonction utilitaire pour filtrer les pays par sous-région
export const getCountriesBySubregion = (subregion: string): Country[] => {
  return countriesNorthOfEquator.filter(country => country.subregion === subregion);
};

// Fonction utilitaire pour obtenir le nombre total de pays
export const getTotalCountriesCount = (): number => {
  return countriesNorthOfEquator.length;
};

// Fonction utilitaire pour obtenir les statistiques par région
export const getRegionStatistics = () => {
  const stats: { [key: string]: number } = {};
  countriesNorthOfEquator.forEach(country => {
    stats[country.region] = (stats[country.region] || 0) + 1;
  });
  return stats;
};