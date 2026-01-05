import { useQuery } from 'react-query';
import { dashboardAPI } from '../services/api';

// Product Hooks
export const usePresenceHeatmap = (filters) => {
  return useQuery(
    ['presenceHeatmap', filters],
    () => dashboardAPI.getPresenceHeatmap(filters),
    {
      staleTime: 10 * 60 * 1000,
      refetchInterval: 10 * 60 * 1000,
      enabled: !!filters,
    }
  );
};

// NOUVEAU HOOK POUR LE HEATMAP ZONAL - CORRIGÉ SEULEMENT POUR CE HOOK
export const useZonePresenceHeatmap = (filters) => {
  return useQuery(
    ['zonePresenceHeatmap', filters],
    () => dashboardAPI.getZonePresenceHeatmap(filters),
    {
      staleTime: 10 * 60 * 1000,
      refetchInterval: 10 * 60 * 1000,
      enabled: !!filters,
      select: (data) => data.data, // UNIQUEMENT pour ce hook qui a une structure différente
      onSuccess: (data) => {
        console.log('✅ Zone Presence Heatmap Data:', data);
      },
      onError: (error) => {
        console.error('❌ Zone Presence Heatmap Error:', error);
      }
    }
  );
};

// LES AUTRES HOOKS RESTENT INCHANGÉS (sans select)
export const useProductKPIs = (filters) => {
  return useQuery(
    ['productKPIs', filters],
    () => dashboardAPI.getProductKPIs(filters),
    {
      staleTime: 5 * 60 * 1000,
      refetchInterval: 10 * 60 * 1000, // Actualisation chaque 10 minute
      enabled: !!filters,
    }
  );
};

export const usePriceComparison = (filters) => {
  return useQuery(
    ['priceComparison', filters],
    () => dashboardAPI.getPriceComparison(filters),
    {
      staleTime: 15 * 60 * 1000,
      refetchInterval: 10 * 60 * 1000, // Actualisation chaque 10 minute
      enabled: !!filters,
    }
  );
};

export const useProductPresence = (filters) => {
  return useQuery(
    ['productPresence', filters],
    () => dashboardAPI.getProductPresence(filters),
    {
      staleTime: 10 * 60 * 1000,
      refetchInterval: 10 * 60 * 1000, // Actualisation chaque minute
      enabled: !!filters,
    }
  );
};

export const usePriceErrors = (filters) => {
  return useQuery(
    ['priceErrors', filters],
    () => dashboardAPI.getPriceErrors(filters),
    {
      staleTime: 2 * 60 * 1000,
      refetchInterval: 10 * 60 * 1000, // Actualisation chaque minute
      enabled: !!filters,
    }
  );
};

// Audit Hooks
export const useAuditKPIs = (filters) => {
  return useQuery(
    ['auditKPIs', filters],
    () => dashboardAPI.getAuditKPIs(filters),
    {
      staleTime: 5 * 60 * 1000,
      refetchInterval: 10 * 60 * 1000, // Actualisation chaque minute
      enabled: !!filters,
    }
  );
};

export const useDailyAuditTrend = (filters) => {
  return useQuery(
    ['dailyAuditTrend', filters],
    () => dashboardAPI.getDailyAuditTrend(filters),
    {
      staleTime: 15 * 60 * 1000,
      refetchInterval: 10 * 60 * 1000, // Actualisation chaque minute
      enabled: !!filters,
    }
  );
};

export const useMonthlyAuditTrend = (filters) => {
  return useQuery(
    ['monthlyAuditTrend', filters],
    () => dashboardAPI.getMonthlyAuditTrend(filters),
    {
      staleTime: 30 * 60 * 1000,
      refetchInterval: 10 * 60 * 1000, // Actualisation chaque minute
      enabled: !!filters,
    }
  );
};

export const useTopUsers = (filters, limit = 10) => {
  return useQuery(
    ['topUsers', filters, limit],
    () => dashboardAPI.getTopUsers({ ...filters, limit }),
    {
      staleTime: 5 * 60 * 1000,
      refetchInterval: 10 * 60 * 1000, // Actualisation chaque minute
      enabled: !!filters,
    }
  );
};

export const useTopZones = (filters, limit = 10) => {
  return useQuery(
    ['topZones', filters, limit],
    () => dashboardAPI.getTopZones({ ...filters, limit }),
    {
      staleTime: 5 * 60 * 1000,
      refetchInterval: 10 * 60 * 1000, // Actualisation chaque minute
      enabled: !!filters,
    }
  );
};

// Product Presence Timeline Hook
export const useProductPresenceTimeline = (filters) => {
  return useQuery(
    ['productPresenceTimeline', filters],
    () => dashboardAPI.getProductPresenceTimeline(filters),
    {
      staleTime: 10 * 60 * 1000,
      refetchInterval: 10 * 60 * 1000, // Actualisation chaque minute
      enabled: !!filters,
    }
  );
};

// Data Tab Hook - NOUVEAU HOOK POUR L'ONGLET DATA
export const useDataTable = (filters) => {
  return useQuery(
    ['dataTable', filters],
    () => dashboardAPI.getDataTable(filters),
    {
      staleTime: 5 * 60 * 1000, // 5 minutes
      refetchInterval: 10 * 60 * 1000, // Actualisation chaque 10 minutes
      enabled: !!filters,
      retry: 2,
    }
  );
};

// Data Tab Hook - VERSION ULTRA SIMPLE ET SÉCURISÉE (conservé pour compatibilité)
export const useDataTableOld = (filters) => {
  return useQuery(
    ['dataTableOld', filters],
    async () => {
      try {
        console.log('🔄 useDataTable SIMPLE - Appel API');
        const response = await dashboardAPI.getDataTable(filters);
        console.log('✅ useDataTable SIMPLE - Réponse reçue');
        
        // VERSION SIMPLE : Retourner directement la réponse
        return response.data;
        
      } catch (error) {
        console.error('❌ useDataTable SIMPLE - Erreur:', error);
        return []; // Retourner un tableau vide simple
      }
    },
    {
      staleTime: 5 * 60 * 1000,
      enabled: !!filters,
      retry: 1,
      refetchOnWindowFocus: false,
    }
  );
};

// Data Export Hook
export const useDataExport = (filters) => {
  return useQuery(
    ['dataExport', filters],
    async () => {
      try {
        const response = await dashboardAPI.exportDataCSV(filters);
        return response.data;
      } catch (error) {
        console.error('❌ useDataExport - Erreur export:', error);
        return null;
      }
    },
    {
      staleTime: 60 * 60 * 1000, // 1 heure
      enabled: !!filters,
      refetchOnWindowFocus: false,
    }
  );
};

// Data Tab Count Hook
export const useDataTableCount = (filters) => {
  return useQuery(
    ['dataTableCount', filters],
    () => dashboardAPI.getDataTableCount(filters),
    {
      staleTime: 5 * 60 * 1000, // 5 minutes
      refetchInterval: 10 * 60 * 1000, // Actualisation chaque 10 minutes
      enabled: !!filters,
      retry: 2,
    }
  );
};

// kpi DataTab :

export const useStoresCount = (filters) => {
  return useQuery(
    ['storesCount', filters],
    () => dashboardAPI.getStoresCount(filters),
    {
      staleTime: 5 * 60 * 1000,
      enabled: !!filters,
    }
  );
};

export const useProductsCount = (filters) => {
  return useQuery(
    ['productsCount', filters],
    () => dashboardAPI.getProductsCount(filters),
    {
      staleTime: 5 * 60 * 1000,
      enabled: !!filters,
    }
  );
};

export const useTotalQuantity = (filters) => {
  return useQuery(
    ['totalQuantity', filters],
    () => dashboardAPI.getTotalQuantity(filters),
    {
      staleTime: 5 * 60 * 1000,
      enabled: !!filters,
    }
  );
};

// Bottom Users Hook
export const useBottomUsers = (filters, limit = 10) => {
  return useQuery(
    ['bottomUsers', filters, limit],
    () => dashboardAPI.getBottomUsers({ ...filters, limit }),
    {
      staleTime: 5 * 60 * 1000,
      refetchInterval: 10 * 60 * 1000,
      enabled: !!filters,
    }
  );
};

// Bottom Zones Hook
export const useBottomZones = (filters, limit = 10) => {
  return useQuery(
    ['bottomZones', filters, limit],
    () => dashboardAPI.getBottomZones({ ...filters, limit }),
    {
      staleTime: 5 * 60 * 1000,
      refetchInterval: 10 * 60 * 1000,
      enabled: !!filters,
    }
  );
};