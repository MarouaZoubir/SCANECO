// src/services/suppliersService.js

/**
 * Service pour charger et gérer les données des fournisseurs tech durables
 */

// Import du fichier JSON (vous devrez mettre le JSON dans src/data/)
import suppliersData from '@/data/fournisseurs_tech_durables.json';

/**
 * Récupère tous les fournisseurs
 */
export const getAllSuppliers = () => {
  return suppliersData.fournisseurs || [];
};

/**
 * Récupère un fournisseur par son ID
 */
export const getSupplierById = (id) => {
  const suppliers = getAllSuppliers();
  return suppliers.find(supplier => supplier.id.toString() === id.toString());
};

/**
 * Recherche des fournisseurs par mot-clé
 * Recherche dans le nom, description, catégories et produits
 */
export const searchSuppliers = (query) => {
  if (!query || query.trim() === '') {
    return getAllSuppliers();
  }

  const lowerQuery = query.toLowerCase();
  const suppliers = getAllSuppliers();

  return suppliers.filter(supplier => {
    // Recherche dans le nom
    if (supplier.nom_entreprise.toLowerCase().includes(lowerQuery)) {
      return true;
    }

    // Recherche dans la description
    if (supplier.description.toLowerCase().includes(lowerQuery)) {
      return true;
    }

    // Recherche dans les catégories
    if (supplier.categories_produits.some(cat => 
      cat.toLowerCase().includes(lowerQuery)
    )) {
      return true;
    }

    // Recherche dans les noms de produits
    if (supplier.produits.some(prod => 
      prod.nom_produit.toLowerCase().includes(lowerQuery)
    )) {
      return true;
    }

    return false;
  });
};

/**
 * Filtre les fournisseurs par score
 */
export const filterSuppliersByScore = (suppliers, scoreRange) => {
  if (!scoreRange || scoreRange === 'Tous') {
    return suppliers;
  }

  const ranges = {
    'Excellent (A)': [85, 100],
    'Bon (B)': [70, 84],
    'Moyen (C)': [50, 69],
    'À améliorer (D)': [0, 49]
  };

  const [min, max] = ranges[scoreRange] || [0, 100];

  return suppliers.filter(supplier => {
    const score = supplier.score_moyen_entreprise;
    return score >= min && score <= max;
  });
};

/**
 * Filtre les fournisseurs par ville
 */
export const filterSuppliersByCity = (suppliers, city) => {
  if (!city || city === 'Toutes') {
    return suppliers;
  }

  return suppliers.filter(supplier => 
    supplier.localisation.ville === city
  );
};

/**
 * Filtre les fournisseurs par catégorie
 */
export const filterSuppliersByCategory = (suppliers, category) => {
  if (!category || category === 'Toutes') {
    return suppliers;
  }

  return suppliers.filter(supplier =>
    supplier.categories_produits.includes(category)
  );
};

/**
 * Récupère toutes les villes disponibles
 */
export const getAvailableCities = () => {
  const suppliers = getAllSuppliers();
  const cities = [...new Set(suppliers.map(s => s.localisation.ville))];
  return cities.sort();
};

/**
 * Récupère toutes les catégories disponibles
 */
export const getAvailableCategories = () => {
  return suppliersData.categories_disponibles || [];
};

/**
 * Récupère les statistiques globales
 */
export const getGlobalStats = () => {
  return suppliersData.statistiques_globales || {};
};

/**
 * Transforme un fournisseur au format attendu par ProviderCard
 */
export const transformSupplierForCard = (supplier) => {
  return {
    id: supplier.id.toString(),
    name: supplier.nom_entreprise,
    sector: supplier.categories_produits.join(', '),
    location: `${supplier.localisation.ville}, ${supplier.localisation.pays}`,
    score: Math.round(supplier.score_moyen_entreprise),
    description: supplier.description,
  };
};

/**
 * Transforme un fournisseur au format attendu par la page Provider
 */
export const transformSupplierForDetail = (supplier) => {
  // Calculer les métriques moyennes à partir des produits
  const products = supplier.produits;
  const avgMetrics = products.reduce((acc, prod) => {
    const metrics = prod.score_durabilite;
    return {
      carbonFootprint: [...(acc.carbonFootprint || []), metrics.empreinte_carbone],
      recyclability: [...(acc.recyclability || []), metrics.recyclabilite_pct],
      localSourcing: [...(acc.localSourcing || []), metrics.approvisionnement_local_pct],
      socialImpact: [...(acc.socialImpact || []), metrics.impact_social],
    };
  }, {});

  // Empreinte carbone la plus fréquente
  const carbonCounts = {};
  avgMetrics.carbonFootprint.forEach(c => {
    carbonCounts[c] = (carbonCounts[c] || 0) + 1;
  });
  const mostCommonCarbon = Object.keys(carbonCounts).reduce((a, b) => 
    carbonCounts[a] > carbonCounts[b] ? a : b
  );

  // Recyclabilité moyenne
  const avgRecyclability = Math.round(
    avgMetrics.recyclability.reduce((a, b) => a + b, 0) / avgMetrics.recyclability.length
  );

  // Approvisionnement local moyen
  const avgLocalSourcing = Math.round(
    avgMetrics.localSourcing.reduce((a, b) => a + b, 0) / avgMetrics.localSourcing.length
  );

  // Impact social le plus fréquent
  const socialCounts = {};
  avgMetrics.socialImpact.forEach(s => {
    socialCounts[s] = (socialCounts[s] || 0) + 1;
  });
  const mostCommonSocial = Object.keys(socialCounts).reduce((a, b) => 
    socialCounts[a] > socialCounts[b] ? a : b
  );

  return {
    id: supplier.id.toString(),
    name: supplier.nom_entreprise,
    sector: supplier.categories_produits.join(', '),
    location: `${supplier.localisation.ville}, ${supplier.localisation.pays}`,
    score: Math.round(supplier.score_moyen_entreprise),
    description: supplier.description,
    labels: supplier.certifications_entreprise,
    metrics: {
      carbonFootprint: mostCommonCarbon,
      recyclability: `${avgRecyclability}%`,
      localSourcing: `${avgLocalSourcing}%`,
      socialImpact: mostCommonSocial
    },
    sources: supplier.sources_donnees,
    products: supplier.produits,
    contact: supplier.contact,
    info: supplier.informations,
    engagement: supplier.engagement_durable,
    conditions: supplier.conditions_commerciales,
    lastVerified: supplier.date_derniere_verification
  };
};

export default {
  getAllSuppliers,
  getSupplierById,
  searchSuppliers,
  filterSuppliersByScore,
  filterSuppliersByCity,
  filterSuppliersByCategory,
  getAvailableCities,
  getAvailableCategories,
  getGlobalStats,
  transformSupplierForCard,
  transformSupplierForDetail
};
