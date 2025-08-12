import React, { useState, useMemo } from 'react';
import { countriesNorthOfEquator, Country, getCountriesByRegion, getTotalCountriesCount, getRegionStatistics } from '../data/countriesNorthOfEquator';

const CountriesList: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRegion, setSelectedRegion] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'name' | 'region' | 'latitude'>('name');

  const regions = ['all', ...Array.from(new Set(countriesNorthOfEquator.map(c => c.region)))];
  const stats = getRegionStatistics();

  const filteredCountries = useMemo(() => {
    let filtered = countriesNorthOfEquator;

    // Filtrer par région
    if (selectedRegion !== 'all') {
      filtered = getCountriesByRegion(selectedRegion);
    }

    // Filtrer par terme de recherche
    if (searchTerm) {
      filtered = filtered.filter(country =>
        country.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        country.code.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Trier
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'name':
          return a.name.localeCompare(b.name);
        case 'region':
          return a.region.localeCompare(b.region);
        case 'latitude':
          return b.latitude - a.latitude; // Du nord au sud
        default:
          return 0;
      }
    });

    return filtered;
  }, [searchTerm, selectedRegion, sortBy]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
      <div className="max-w-7xl mx-auto">
        {/* En-tête */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            🌍 Pays au Nord de l'Équateur
          </h1>
          <p className="text-lg text-gray-600">
            Découvrez tous les pays situés dans l'hémisphère nord
          </p>
          <div className="mt-4 text-sm text-gray-500">
            Total: <span className="font-semibold text-blue-600">{getTotalCountriesCount()}</span> pays
          </div>
        </div>

        {/* Statistiques par région */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
          {Object.entries(stats).map(([region, count]) => (
            <div key={region} className="bg-white rounded-lg p-4 shadow-sm text-center">
              <div className="text-2xl font-bold text-blue-600">{count}</div>
              <div className="text-sm text-gray-600 capitalize">{region}</div>
            </div>
          ))}
        </div>

        {/* Contrôles */}
        <div className="bg-white rounded-lg p-6 shadow-sm mb-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Recherche */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                🔍 Rechercher
              </label>
              <input
                type="text"
                placeholder="Nom du pays ou code..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Filtre par région */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                🌎 Région
              </label>
              <select
                value={selectedRegion}
                onChange={(e) => setSelectedRegion(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {regions.map(region => (
                  <option key={region} value={region}>
                    {region === 'all' ? 'Toutes les régions' : region}
                  </option>
                ))}
              </select>
            </div>

            {/* Tri */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                📊 Trier par
              </label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as 'name' | 'region' | 'latitude')}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="name">Nom</option>
                <option value="region">Région</option>
                <option value="latitude">Latitude (Nord → Sud)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Résultats */}
        <div className="text-sm text-gray-600 mb-4">
          {filteredCountries.length} pays trouvés
          {selectedRegion !== 'all' && ` dans ${selectedRegion}`}
          {searchTerm && ` pour "${searchTerm}"`}
        </div>

        {/* Liste des pays */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredCountries.map((country) => (
            <div
              key={country.code}
              className="bg-white rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow cursor-pointer border-l-4 border-blue-500"
            >
              <div className="flex items-start justify-between mb-2">
                <h3 className="font-semibold text-gray-800 text-lg">{country.name}</h3>
                <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full font-medium">
                  {country.code}
                </span>
              </div>
              
              <div className="space-y-1 text-sm text-gray-600">
                <div className="flex items-center">
                  <span className="w-20 text-gray-500">Région:</span>
                  <span className="capitalize">{country.region}</span>
                </div>
                {country.subregion && (
                  <div className="flex items-center">
                    <span className="w-20 text-gray-500">Sous-région:</span>
                    <span className="capitalize">{country.subregion}</span>
                  </div>
                )}
                <div className="flex items-center">
                  <span className="w-20 text-gray-500">Latitude:</span>
                  <span className={country.latitude >= 0 ? 'text-green-600' : 'text-red-600'}>
                    {country.latitude > 0 ? '🌍 Nord' : '🌍 Sud'} ({country.latitude}°)
                  </span>
                </div>
                <div className="flex items-center">
                  <span className="w-20 text-gray-500">Longitude:</span>
                  <span>{country.longitude}°</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Message si aucun résultat */}
        {filteredCountries.length === 0 && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🌍</div>
            <h3 className="text-xl font-semibold text-gray-600 mb-2">Aucun pays trouvé</h3>
            <p className="text-gray-500">
              Essayez de modifier vos critères de recherche ou de filtrage
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default CountriesList;