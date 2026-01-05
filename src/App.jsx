import React, { useState, useEffect } from 'react';
import { ThemeProvider } from '@mui/material/styles';
import { QueryClient, QueryClientProvider } from 'react-query';
import { DashboardLayout } from './components/layout/DashboardLayout';
import { ProductTab } from './components/dashboard/ProductTab/ProductTab';
import { AuditTab } from './components/dashboard/AuditTab/AuditTab';
import { DataTab } from './components/dashboard/DataTab/DataTab';
import { dashboardTheme } from './styles/theme';
import { AdvancedFilters } from './components/common/Filters/AdvancedFilters';
import { useDashboardFilters } from './hooks/useDashboardFilters';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
});

// Composant pour les filtres partagés
const DashboardFilters = ({ filters, onFiltersChange, onApply, activeTab }) => {
  const [availableZones, setAvailableZones] = useState([]);
  const [availableStores, setAvailableStores] = useState([]);
  const [availableProducts, setAvailableProducts] = useState([]);
  const [availableUsers, setAvailableUsers] = useState([]);

  // Configuration des filtres par onglet
  const getFilterConfig = () => {
    switch (activeTab) {
      case 'product':
        return {
          showDateRange: true,
          showZone: true,
          showStore: true,
          showProduct: true,
          showUser: false
        };
      case 'audit':
        return {
          showDateRange: true,
          showZone: true,
          showStore: true,
          showProduct: false,
          showUser: true
        };
      case 'data':
        return {
          showDateRange: true,
          showZone: true,
          showStore: true,
          showProduct: true,
          showUser: true
        };
      default:
        return {
          showDateRange: true,
          showZone: true,
          showStore: true,
          showProduct: true,
          showUser: true
        };
    }
  };

  // CHARGEMENT DES DONNÉES RÉELES DEPUIS VOTRE BACKEND
  useEffect(() => {
    const fetchFilterData = async () => {
      try {
        // Récupérer les zones
        const zonesResponse = await fetch('/api/zones');
        const zonesData = await zonesResponse.json();
        setAvailableZones(zonesData);

        // Récupérer les magasins
        const storesResponse = await fetch('/api/stores');
        const storesData = await storesResponse.json();
        setAvailableStores(storesData);

        // Récupérer les produits
        const productsResponse = await fetch('/api/products');
        const productsData = await productsResponse.json();
        setAvailableProducts(productsData);

        // Récupérer les utilisateurs
        const usersResponse = await fetch('/api/users');
        const usersData = await usersResponse.json();
        setAvailableUsers(usersData);
      } catch (error) {
        console.error('Erreur chargement données filtres:', error);
      }
    };

    fetchFilterData();
  }, []);

  return (
    <AdvancedFilters
      filters={filters}
      onFiltersChange={onFiltersChange}
      onApply={onApply}
      availableZones={availableZones}
      availableStores={availableStores}
      availableProducts={availableProducts}
      availableUsers={availableUsers}
      filterConfig={getFilterConfig()}
    />
  );
};

function App() {
  const [activeTab, setActiveTab] = useState('product');
  const { filters, setFilters, apiFilters } = useDashboardFilters();

  const handleApplyFilters = () => {
    console.log('Filtres appliqués:', apiFilters);
    // Les données se rechargeront automatiquement via les hooks React Query
  };

  const renderActiveTab = () => {
    const tabContent = (() => {
      switch (activeTab) {
        case 'product':
          return <ProductTab apiFilters={apiFilters} />;
        case 'audit':
          return <AuditTab apiFilters={apiFilters} />;
        case 'data':
          return <DataTab apiFilters={apiFilters} />;
        default:
          return <ProductTab apiFilters={apiFilters} />;
      }
    })();

    // Inclure les filtres dans les children pour la sidebar
    return React.cloneElement(tabContent, {
      filters: (
        <DashboardFilters
          filters={filters}
          onFiltersChange={setFilters}
          onApply={handleApplyFilters}
          activeTab={activeTab}
        />
      )
    });
  };

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider theme={dashboardTheme}>
        <DashboardLayout activeTab={activeTab} onTabChange={setActiveTab}>
          {renderActiveTab()}
        </DashboardLayout>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;