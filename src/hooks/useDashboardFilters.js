import { useState, useMemo } from 'react';

/**
 * Hook unifié pour la gestion des filtres du dashboard
 * 
 * @returns {Object} - Objet contenant les filtres, setters et utilitaires
 */
export const useDashboardFilters = () => {
  // État pour stocker les filtres actuels
  const [filters, setFilters] = useState({
    startDate: null,
    endDate: null,
    zone_ids: null,
    store_ids: null,
    product_ids: null,
    user_ids: null,
  });

  // Conversion des filtres pour l'API
  const apiFilters = useMemo(() => {
    const apiParams = {};
    
    // Conversion des dates
    if (filters.startDate) {
      apiParams.start_date = filters.startDate.toISOString().split('T')[0];
    }
    if (filters.endDate) {
      apiParams.end_date = filters.endDate.toISOString().split('T')[0];
    }
    
    // Conversion des IDs (uniquement si une valeur est sélectionnée)
    if (filters.zone_ids && filters.zone_ids !== '') {
      apiParams.zone_ids = [filters.zone_ids];
    }
    if (filters.store_ids && filters.store_ids !== '') {
      apiParams.store_ids = [filters.store_ids];
    }
    if (filters.product_ids && filters.product_ids !== '') {
      apiParams.product_ids = [filters.product_ids];
    }
    if (filters.user_ids && filters.user_ids !== '') {
      apiParams.user_ids = [filters.user_ids];
    }

    return apiParams;
  }, [filters]);

  // Vérifier si des filtres sont actifs
  const hasActiveFilters = useMemo(() => {
    return Object.values(apiFilters).some(value => 
      value !== undefined && value !== null && value !== ''
    );
  }, [apiFilters]);

  // Réinitialiser tous les filtres
  const resetFilters = () => {
    setFilters({
      startDate: null,
      endDate: null,
      zone_ids: null,
      store_ids: null,
      product_ids: null,
      user_ids: null,
    });
  };

  // Mettre à jour un filtre spécifique
  const updateFilter = (key, value) => {
    setFilters(prev => ({
      ...prev,
      [key]: value
    }));
  };

  return {
    // État actuel des filtres (format UI)
    filters,
    
    // Filtres formatés pour l'API
    apiFilters,
    
    // Setters
    setFilters,
    updateFilter,
    
    // Actions
    resetFilters,
    
    // Utilitaires
    hasActiveFilters,
    
    // Métadonnées
    filterCount: Object.values(apiFilters).filter(Boolean).length
  };
};