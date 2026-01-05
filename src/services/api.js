import axios from 'axios';

const API_BASE_URL = '/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
});

// Intercepteur pour logging et erreurs
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error);
    return Promise.reject(error);
  }
);

// Fonction utilitaire pour construire les paramètres correctement
const buildParams = (filters) => {
  const params = new URLSearchParams();
  
  // Ajouter tous les filtres de base
  if (filters.start_date) params.append('start_date', filters.start_date);
  if (filters.end_date) params.append('end_date', filters.end_date);
  
  // Gérer les listes d'IDs correctement
  if (filters.zone_ids) {
    if (Array.isArray(filters.zone_ids)) {
      filters.zone_ids.forEach(id => params.append('zone_ids', id));
    } else {
      params.append('zone_ids', filters.zone_ids);
    }
  }
  
  if (filters.store_ids) {
    if (Array.isArray(filters.store_ids)) {
      filters.store_ids.forEach(id => params.append('store_ids', id));
    } else {
      params.append('store_ids', filters.store_ids);
    }
  }
  
  if (filters.product_ids) {
    if (Array.isArray(filters.product_ids)) {
      filters.product_ids.forEach(id => params.append('product_ids', id));
    } else {
      params.append('product_ids', filters.product_ids);
    }
  }
  
  if (filters.user_ids) {
    if (Array.isArray(filters.user_ids)) {
      filters.user_ids.forEach(id => params.append('user_ids', id));
    } else {
      params.append('user_ids', filters.user_ids);
    }
  }
  
  return params;
};

export const dashboardAPI = {
  // Onglet Product - AVEC URLSearchParams
  getProductKPIs: (filters) => {
    const params = buildParams(filters);
    return api.get(`/dashboard/products/kpis?${params.toString()}`);
  },
  
  getPriceComparison: (filters) => {
    const params = buildParams(filters);
    return api.get(`/dashboard/products/price-comparison?${params.toString()}`);
  },
  
  getProductPresence: (filters) => {
    const params = buildParams(filters);
    return api.get(`/dashboard/products/product-presence?${params.toString()}`);
  },
  
  getPriceErrors: (filters) => {
    const params = buildParams(filters);
    return api.get(`/dashboard/products/price-errors?${params.toString()}`);
  },

  getProductPresenceTimeline: (filters) => {
    const params = buildParams(filters);
    return api.get(`/dashboard/products/presence-timeline?${params.toString()}`);
  },

  // NOUVEL ENDPOINT POUR LE HEATMAP ZONAL
  getZonePresenceHeatmap: (filters) => {
    const params = buildParams(filters);
    return api.get(`/dashboard/products/zone-presence-heatmap?${params.toString()}`);
  },

  getPresenceHeatmap: (filters) => {
    const params = buildParams(filters);
    return api.get(`/dashboard/products/presence-heatmap?${params.toString()}`);
  },

  // Onglet Audit - AVEC URLSearchParams
  getAuditKPIs: (filters) => {
    const params = buildParams(filters);
    return api.get(`/dashboard/audits/kpis?${params.toString()}`);
  },
  
  getDailyAuditTrend: (filters) => {
    const params = buildParams(filters);
    return api.get(`/dashboard/audits/daily-trend?${params.toString()}`);
  },
  
  getMonthlyAuditTrend: (filters) => {
    const params = buildParams(filters);
    return api.get(`/dashboard/audits/monthly-trend?${params.toString()}`);
  },
  
  getTopUsers: (filters, limit = 10) => {
    const params = buildParams(filters);
    params.append('limit', limit.toString());
    return api.get(`/dashboard/audits/top-users?${params.toString()}`);
  },
  
  getTopZones: (filters, limit = 10) => {
    const params = buildParams(filters);
    params.append('limit', limit.toString());
    return api.get(`/dashboard/audits/top-zones?${params.toString()}`);
  },

  // NOUVELLES MÉTHODES POUR LES BOTTOM 10
  getBottomUsers: (filters) => {
    const params = buildParams(filters);
    return api.get(`/dashboard/audits/bottom-users?${params.toString()}`);
  },
  
  getBottomZones: (filters) => {
    const params = buildParams(filters);
    return api.get(`/dashboard/audits/bottom-zones?${params.toString()}`);
  },

  // Data Tab endpoints
  getDataTable: (filters) => {
    const params = buildParams(filters);
    return api.get(`/dashboard/data/table?${params.toString()}`);
  },
  
  getDataTableCount: (filters) => {
    const params = buildParams(filters);
    return api.get(`/dashboard/data/table/count?${params.toString()}`);
  },

  // NOUVEAUX ENDPOINTS POUR LES STATISTIQUES PRÉCISES
  getStoresCount: (filters) => {
    const params = buildParams(filters);
    return api.get(`/dashboard/data/stores/count?${params.toString()}`);
  },

  getProductsCount: (filters) => {
    const params = buildParams(filters);
    return api.get(`/dashboard/data/products/count?${params.toString()}`);
  },

  getTotalQuantity: (filters) => {
    const params = buildParams(filters);
    return api.get(`/dashboard/data/quantity/total?${params.toString()}`);
  },

  // Onglet Data - Exports
  exportAuditsCSV: (filters) => {
    const params = buildParams(filters);
    return api.get(`/dashboard/data/audits/csv?${params.toString()}`, { 
      responseType: 'blob'
    });
  },

  exportProductsCSV: () => {
    return api.get('/dashboard/data/products/csv', { 
      responseType: 'blob'
    });
  },

  exportStatsJSON: (filters) => {
    const params = buildParams(filters);
    return api.get(`/dashboard/data/stats/json?${params.toString()}`);
  },

  // Debug endpoint pour tester les paramètres
  debugParams: (filters) => {
    const params = buildParams(filters);
    return api.get(`/dashboard/debug-params?${params.toString()}`);
  }
};

export default api;