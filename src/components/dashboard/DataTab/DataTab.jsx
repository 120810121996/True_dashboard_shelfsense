// app/components/dashboard/DataTab/DataTab.jsx
import React from 'react';
import {
  Grid,
  Card,
  CardContent,
  Typography,
  Box,
  CircularProgress,
  Alert,
  Button,
} from '@mui/material';
import {
  Download as DownloadIcon,
} from '@mui/icons-material';
import { SummaryTable } from "../../common/Tables/SummaryTable";
import { KpiCard } from '../../../components/common/Charts/KpiCard'; // Import du KpiCard réutilisable

// Import des hooks de données
import { 
  useDataTable, 
  useDataTableCount, 
  useStoresCount, 
  useProductsCount, 
  useTotalQuantity 
} from '../../../hooks/useDashboardData';

// Fonction utilitaire pour exporter en CSV
const exportDataCSV = async (apiFilters, filename = 'donnees_audits') => {
  try {
    const params = new URLSearchParams();
    
    if (apiFilters.start_date) params.append('start_date', apiFilters.start_date);
    if (apiFilters.end_date) params.append('end_date', apiFilters.end_date);
    if (apiFilters.zone_ids) apiFilters.zone_ids.forEach(id => params.append('zone_ids', id));
    if (apiFilters.store_ids) apiFilters.store_ids.forEach(id => params.append('store_ids', id));
    if (apiFilters.product_ids) apiFilters.product_ids.forEach(id => params.append('product_ids', id));
    if (apiFilters.user_ids) apiFilters.user_ids.forEach(id => params.append('user_ids', id));

    const url = `/api/dashboard/data/export/csv?${params.toString()}`;
    
    const link = document.createElement('a');
    link.href = url;
    link.download = `${filename}_${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    console.log('✅ Export CSV Data réussi');
  } catch (error) {
    console.error('❌ Erreur lors de l\'export CSV:', error);
    alert('Erreur lors de l\'export des données. Veuillez réessayer.');
  }
};

// Fonction pour formater la date
const formatDate = (dateString) => {
  if (!dateString) return 'N/A';
  try {
    const date = new Date(dateString);
    return date.toLocaleDateString('fr-FR', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit'
    });
  } catch (error) {
    console.error('Erreur formatage date:', dateString, error);
    return 'Date invalide';
  }
};

// Fonction pour formater le prix
const formatPrice = (price) => {
  if (price === null || price === undefined) return '0 FCFA';
  return `${parseFloat(price).toLocaleString('fr-FR')} FCFA`;
};

export const DataTab = ({ apiFilters, filters }) => {
  // Hooks de données
  const { data: tableDataResponse, isLoading, error } = useDataTable(apiFilters);
  const { data: countResponse, isLoading: countLoading } = useDataTableCount(apiFilters);
  
  // Hooks pour les statistiques précises
  const { data: storesCountResponse, isLoading: storesLoading } = useStoresCount(apiFilters);
  const { data: productsCountResponse, isLoading: productsLoading } = useProductsCount(apiFilters);
  const { data: totalQuantityResponse, isLoading: quantityLoading } = useTotalQuantity(apiFilters);

  // Extraction et formatage des données du tableau
  const rawTableData = tableDataResponse?.data || tableDataResponse || [];
  
  // Générer des IDs uniques pour MUI Data Grid et formater les données
  const tableData = Array.isArray(rawTableData) 
    ? rawTableData.map((row, index) => {
        return {
          ...row,
          id: `row-${index}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
          // Formater les données pour l'affichage
          formatted_audit_date: formatDate(row.audit_date),
          formatted_expected_price: formatPrice(row.expected_price),
          formatted_detected_price: formatPrice(row.detected_price),
          formatted_price_discrepancy: formatPrice(row.price_discrepancy),
        };
      })
    : [];

  // Extraire les counts depuis les réponses API
  const totalCount = countResponse?.data?.total_count || countResponse?.total_count || 0;
  const storesCount = storesCountResponse?.data?.stores_count || storesCountResponse?.stores_count || 0;
  const productsCount = productsCountResponse?.data?.products_count || productsCountResponse?.products_count || 0;
  const totalQuantity = totalQuantityResponse?.data?.total_quantity || totalQuantityResponse?.total_quantity || 0;
  
  const displayedCount = tableData.length;

  // Debug des données
  console.log('🔍 DataTab - Debug Counts:');
  console.log('  - Total Count API:', totalCount);
  console.log('  - Stores Count API:', storesCount);
  console.log('  - Products Count API:', productsCount);
  console.log('  - Total Quantity API:', totalQuantity);
  console.log('  - Displayed Count:', displayedCount);

  const handleExportCSV = () => {
    exportDataCSV(apiFilters, 'donnees_audits');
  };

  // Colonnes pour la table Data
  const dataColumns = [
    { 
      field: 'formatted_audit_date', 
      headerName: 'Date Audit', 
      width: 220,  
      headerAlign: 'center',
      align: 'center',
      headerClassName: 'bold-header',
    },
    { 
      field: 'zone_name', 
      headerName: 'Zone', 
      width: 220,  
      headerAlign: 'center',
      align: 'center',
      headerClassName: 'bold-header',
    },
    { 
      field: 'store_name', 
      headerName: 'Magasin', 
      width: 250,  
      headerAlign: 'center',
      align: 'center',
      headerClassName: 'bold-header',
    },
    { 
      field: 'user_name', 
      headerName: 'Utilisateur', 
      width: 220,  
      headerAlign: 'center',
      align: 'center',
      headerClassName: 'bold-header',
    },
    { 
      field: 'product_name', 
      headerName: 'Produit', 
      width: 220,  
      headerAlign: 'center',
      align: 'center',
      headerClassName: 'bold-header',
    },
    // Colonne Quantité
    { 
      field: 'quantity', 
      headerName: 'Quantité', 
      width: 220,
      headerAlign: 'center',
      align: 'center',
      headerClassName: 'bold-header',
      type: 'number',
    },
    { 
      field: 'formatted_expected_price', 
      headerName: 'Prix UCB', 
      width: 220,
      headerAlign: 'center',
      align: 'center',
      headerClassName: 'bold-header',
    },
    { 
      field: 'formatted_detected_price', 
      headerName: 'Prix Store', 
      width: 220,
      headerAlign: 'center',
      align: 'center',
      headerClassName: 'bold-header',
    },
    { 
      field: 'formatted_price_discrepancy', 
      headerName: 'Écart Prix', 
      width: 120,
      headerAlign: 'center',
      align: 'center',
      headerClassName: 'bold-header',
      cellClassName: (params) => {
        if (!params.row.price_discrepancy) return '';
        const discrepancy = parseFloat(params.row.price_discrepancy);
        return discrepancy > 100 ? 'price-error' : discrepancy > 50 ? 'price-warning' : 'price-ok';
      }
    },
  ];

  if (error) {
    return (
      <Alert severity="error" sx={{ mt: 2 }}>
        Erreur lors du chargement des données Data: {error.message}
      </Alert>
    );
  }

  return (
    <Box>
      {/* En-tête avec titre et bouton d'export */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
      </Box>

      {/* Section avec KPIs et bouton CSV aligné à droite */}
      <Box sx={{ mb: 4 }}>
        <Grid container spacing={3} sx={{ mb: 2 }}>
          {/* KPI 1: Total Enregistrements */}
          <Grid item xs={12} sm={6} md={3}>
            <KpiCard
              title="Total Enregistrements"
              value={totalCount.toLocaleString('fr-FR')}
              color="primary"
              loading={countLoading}
              /*tooltip="Nombre total d'enregistrements dans la base de données"*/
            />
          </Grid>
          
          {/* KPI 2: Produits Distincts */}
          <Grid item xs={12} sm={6} md={3}>
            <KpiCard
              title="Produits Distincts"
              value={productsCount.toLocaleString('fr-FR')}
              color="secondary"
              loading={productsLoading}
            />
          </Grid>
          
          {/* KPI 3: Magasins Audités */}
          <Grid item xs={12} sm={6} md={3}>
            <KpiCard
              title="Magasins Audités"
              value={storesCount.toLocaleString('fr-FR')}
              color="success"
              loading={storesLoading}
            />
          </Grid>
          
          {/* KPI 4: Quantité Totale */}
          <Grid item xs={12} sm={6} md={3}>
            <KpiCard
              title="Quantité Totale"
              value={totalQuantity.toLocaleString('fr-FR')}
              color="info"
              loading={quantityLoading}
              /*tooltip="Quantité totale de produits détectés lors des audits"*/
            />
          </Grid>
        </Grid>

        {/* Bouton CSV aligné à droite */}
        <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 2 }}>
          <Button 
            variant="contained" 
            startIcon={<DownloadIcon />}
            onClick={handleExportCSV}
            disabled={isLoading || !tableData || tableData.length === 0}
            sx={{
              backgroundColor: '#2e7d32',
              '&:hover': {
                backgroundColor: '#1b5e20',
              },
              minHeight: '50px',
              px: 2,
              fontWeight: 'bold',
              fontSize: '1rem'
            }}
          >
            Exporter CSV
          </Button>
        </Box>
      </Box>

      {/* Tableau principal */}
      <Grid container spacing={3}>
        <Grid item xs={12}>
          <Card>
            <CardContent>
              <SummaryTable
                data={tableData}
                columns={dataColumns}
                loading={isLoading}
                pageSize={1000}
                height={600}
              />
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Styles pour les cellules de prix et les en-têtes */}
      <style jsx>{`
        :global(.bold-header) {
          font-weight: bold !important;
          font-size:25px !important;
          text-align: center;
        }
        :global(.price-ok) {
          background-color: rgba(76, 175, 80, 0.1) !important;
        }
        :global(.price-warning) {
          background-color: rgba(255, 152, 0, 0.1) !important;
        }
        :global(.price-error) {
          background-color: rgba(244, 67, 54, 0.1) !important;
        }
      `}</style>
    </Box>
  );
};

export default DataTab;