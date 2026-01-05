// app/components/dashboard/ProductTab/ProductTab.jsx
import React, { useState, useEffect } from 'react';
import {
  Grid,
  Card,
  CardContent,
  Typography,
  Box,
  Alert,
  Button,
  useTheme,
} from '@mui/material';
import {
  Inventory2 as ProductIcon,
  LocalBar as BottleIcon,
  Download as DownloadIcon,
} from '@mui/icons-material';

// Import des composants chart réutilisables
import { KpiCard } from '../../../components/common/Charts/KpiCard';
import { BarChart } from '../../../components/common/Charts/BarChart';
import { ScatterPlot } from '../../../components/common/Charts/ScatterPlot';
import { ZonePresenceHeatmapExact } from '../../../components/common/Charts/ZonePresenceHeatmapExact';

// Import des hooks de données
import { 
  useProductKPIs, 
  usePriceComparison, 
  usePriceErrors, 
  useZonePresenceHeatmap 
} from '../../../hooks/useDashboardData';

// Fonction utilitaire pour exporter en PNG
const exportChartAsPNG = async (chartId, filename = 'chart') => {
  try {
    const Plotly = await import('plotly.js-dist-min');
    
    const plotlyChart = document.querySelector(`#${chartId} .js-plotly-plot`);
    
    if (!plotlyChart) {
      console.error('Graphique non trouvé pour l\'ID:', chartId);
      alert('Graphique non trouvé. Veuillez réessayer.');
      return;
    }

    const dataUrl = await Plotly.toImage(plotlyChart, {
      format: 'png',
      width: 1200,
      height: 600,
      scale: 2
    });

    const link = document.createElement('a');
    link.href = dataUrl;
    link.download = `${filename}_${new Date().toISOString().split('T')[0]}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    console.log('Export PNG réussi:', filename);
  } catch (error) {
    console.error('Erreur lors de l\'export PNG:', error);
    alert('Erreur lors de l\'export du graphique. Veuillez réessayer.');
  }
};

export const ProductTab = ({ apiFilters, filters }) => {
  const theme = useTheme();
  
  // Hooks de données
  const { 
    data: kpisData, 
    isLoading: kpisLoading, 
    error: kpisError 
  } = useProductKPIs(apiFilters);

  const { 
    data: priceComparisonData, 
    isLoading: priceLoading 
  } = usePriceComparison(apiFilters);

  const { 
    data: priceErrorsData, 
    isLoading: errorsLoading 
  } = usePriceErrors(apiFilters);

  const { 
    data: zonePresenceData, 
    isLoading: zonePresenceLoading,
    error: zonePresenceError 
  } = useZonePresenceHeatmap(apiFilters);

  // Debug des données
  useEffect(() => {
    console.log('🔍 DEBUG Zone Presence Data:', {
      data: zonePresenceData,
      loading: zonePresenceLoading,
      error: zonePresenceError,
      hasData: zonePresenceData?.data?.length > 0,
      dataLength: zonePresenceData?.data?.length,
      periodsLength: zonePresenceData?.periods?.length,
      zonesLength: zonePresenceData?.zones?.length
    });
  }, [zonePresenceData, zonePresenceLoading, zonePresenceError]);

  // Handlers d'export
  const handleExportPriceComparisonPNG = () => {
    exportChartAsPNG('price-comparison-chart', 'comparaison_prix');
  };

  const handleExportZonePresencePNG = () => {
    exportChartAsPNG('zone-presence-heatmap', 'heatmap_presence_zone');
  };

  const handleExportPriceErrorsPNG = () => {
    exportChartAsPNG('price-errors-chart', 'ecarts_prix');
  };

  // Gestion d'erreur principale
  if (kpisError) {
    return (
      <Alert severity="error" sx={{ mt: 2 }}>
        Erreur lors du chargement des données: {kpisError.message}
      </Alert>
    );
  }

  // Extraction des données pour les KPIs
  const productCounts = kpisData?.data?.products_by_brand || {};
  const productEntries = Object.entries(productCounts);
  const productColors = ['success', 'info', 'warning', 'secondary'];

  // Transformation des données pour le scatter plot (écarts de prix)
  const scatterPlotData = priceErrorsData?.data?.map(item => {
    const ecart = Math.abs(item.detected_price - item.expected_price);
    
    // Déterminer la catégorie d'écart pour la couleur
    let ecartCategory = 'petit';
    
    if (ecart > 500) {
      ecartCategory = 'gros';
    } else if (ecart > 100) {
      ecartCategory = 'moyen';
    }
    
    return {
      ...item,
      ecart,
      ecartCategory,
      label: `${item.product_name} - ${item.store_name}`
    };
  }) || [];

  // Couleurs personnalisées pour le scatter plot (corrigé)
  const scatterColors = {
    'petit': '#00ff15ff',
    'moyen': '#ff9800',
    'gros': '#d32f2f'
  };

  return (
    <Box>
      {/* SECTION KPIs - Utilisation de KpiCard réutilisable */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {/* KPI 1: Total Produits */}
        <Grid item xs={12} sm={6} md={2.4}>
          <KpiCard
            title="Total Produits"
            value={kpisData?.data?.total_products || 0}
            subtitle="Produits audités"
            icon={<ProductIcon />}
            color="primary"
            loading={kpisLoading}
            /*tooltip="Nombre total de produits audités"*/
          />
        </Grid>

        {/* KPIs 2-5: Marques spécifiques */}
        {productEntries.slice(0, 4).map(([brandName, count], index) => (
          <Grid item xs={12} sm={6} md={2.4} key={brandName}>
            <KpiCard
              title={brandName}
              value={count}
              subtitle="Quantité"
              icon={<BottleIcon />}
              color={productColors[index % productColors.length]}
              loading={kpisLoading}
              /*tooltip={`Quantité de produits ${brandName} audités`}*/
            />
          </Grid>
        ))}

        {/* Placeholders pour compléter les 5 cases */}
        {productEntries.length < 4 && 
          Array.from({ length: 4 - productEntries.length }).map((_, index) => (
            <Grid item xs={12} sm={6} md={2.4} key={`empty-${index}`}>
              <KpiCard
                title="Marque à venir"
                value="0"
                subtitle="Non disponible"
                icon={<BottleIcon />}
                color="grey"
                /*tooltip="Aucune donnée disponible pour cette marque"*/
              />
            </Grid>
          ))
        }
      </Grid>

      {/* SECTION GRAPHIQUES */}
      <Grid container spacing={3}>
        {/* GRAPHIQUE 1: Comparaison Prix UCB vs Magasin */}
        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                <Typography variant="h6" gutterBottom>
                  Comparaison Prix UCB vs Magasin
                </Typography>
                <Button 
                  startIcon={<DownloadIcon />} 
                  size="small"
                  onClick={handleExportPriceComparisonPNG}
                  disabled={priceLoading || !priceComparisonData?.data?.length}
                >
                  PNG
                </Button>
              </Box>
              
              <BarChart
                data={priceComparisonData?.data || []}
                xKey="product_name"
                bars={[
                  { 
                    dataKey: 'expected_price', 
                    label: 'Prix UCB', 
                    color: '#1976d2',
                    hovertemplate: '<b>%{x}</b><br>Prix UCB: %{y} FCFA<extra></extra>'
                  },
                  { 
                    dataKey: 'average_detected_price', 
                    label: 'Prix Magasin', 
                    color: '#001881ff',
                    hovertemplate: '<b>%{x}</b><br>Prix Magasin: %{y} FCFA<extra></extra>'
                  }
                ]}
                title=""
                xAxisTitle="Produits"
                yAxisTitle="Prix (FCFA)"
                loading={priceLoading}
                type="grouped"
                height={400}
                showPercentages={false}
                exportId="price-comparison-chart"
                sx={{ 
                  '& .js-plotly-plot': {
                    width: '100% !important'
                  }
                }}
              />
            </CardContent>
          </Card>
        </Grid>

        {/* GRAPHIQUE 2: Heatmap de Présence par Zone - VERSION EXACTE */}
        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                <Typography variant="h6" gutterBottom>
                  Heatmap de Présence par Zone
                </Typography>
                <Button 
                  startIcon={<DownloadIcon />} 
                  size="small"
                  onClick={handleExportZonePresencePNG}
                  disabled={zonePresenceLoading || !zonePresenceData?.data?.length}
                >
                  PNG
                </Button>
              </Box>
              
              {/* Message d'erreur */}
              {zonePresenceError && (
                <Alert severity="error" sx={{ mb: 2 }}>
                  Erreur lors du chargement du heatmap: {zonePresenceError.message}
                </Alert>
              )}

              {/* ZonePresenceHeatmapExact - Identique à ton code original */}
              <Box id="zone-presence-heatmap">
                <ZonePresenceHeatmapExact
                  data={zonePresenceData?.data || []}
                  periods={zonePresenceData?.periods || []}
                  zones={zonePresenceData?.zones || []}
                  loading={zonePresenceLoading}
                  error={zonePresenceError}
                  cellSize={40}
                  showLegend={true}
                  onCellClick={(cellInfo) => {
                    console.log('Cellule cliquée:', cellInfo);
                    // Tu peux ajouter ici une logique de navigation ou d'affichage de détails
                  }}
                />
              </Box>

              
            </CardContent>
          </Card>
        </Grid>

        {/* GRAPHIQUE 3: Écarts de Prix avec ScatterPlot */}
        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                <Typography variant="h6" gutterBottom>
                  Écarts de Prix par Magasin
                </Typography>
                <Button 
                  startIcon={<DownloadIcon />} 
                  size="small"
                  onClick={handleExportPriceErrorsPNG}
                  disabled={errorsLoading || !priceErrorsData?.data?.length}
                >
                  PNG
                </Button>
              </Box>
              
              {/* ScatterPlot pour les écarts de prix */}
              <ScatterPlot
                data={scatterPlotData}
                xKey="store_name"
                yKey="ecart"
                colorKey="ecartCategory"
                title=""
                xAxisTitle="Magasins"
                yAxisTitle="Écart de Prix (FCFA)"
                loading={errorsLoading}
                height={400}
                customColors={scatterColors}
                onPointClick={(pointData) => {
                  console.log('Point cliqué:', pointData);
                  // Ici tu peux ajouter une logique pour afficher des détails
                  // ou naviguer vers une vue détaillée
                }}
                exportId="price-errors-chart"
                sx={{
                  '& .js-plotly-plot': {
                    width: '100% !important'
                  }
                }}
              />

              {/* Légende des écarts */}
              <Box sx={{ 
                mt: 2, 
                p: 2, 
                bgcolor: 'grey.50', 
                borderRadius: 1,
                border: `1px solid ${theme.palette.divider}`
              }}>
                <Typography variant="subtitle2" gutterBottom color="text.primary">
                  Légende des Écarts de Prix :
                </Typography>
                <Grid container spacing={2} sx={{ mt: 1 }}>
                  <Grid item xs={12} sm={4}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Box sx={{ width: 12, height: 12, bgcolor: '#00ff22ff', borderRadius: '50%' }} />
                      <Typography variant="caption">
                        <strong>Petit écart</strong> (&lt;100 FCFA)
                      </Typography>
                    </Box>
                  </Grid>
                  <Grid item xs={12} sm={4}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Box sx={{ width: 12, height: 12, bgcolor: '#ff9800', borderRadius: '50%' }} />
                      <Typography variant="caption">
                        <strong>Écart moyen</strong> (100-500 FCFA)
                      </Typography>
                    </Box>
                  </Grid>
                  <Grid item xs={12} sm={4}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Box sx={{ width: 12, height: 12, bgcolor: '#d32f2f', borderRadius: '50%' }} />
                      <Typography variant="caption">
                        <strong>Gros écart</strong> (&gt;500 FCFA)
                      </Typography>
                    </Box>
                  </Grid>
                </Grid>
                
                <Typography variant="body2" color="text.secondary" sx={{ mt: 2, fontSize: '0.8rem' }}>
                  <strong> Objectif :</strong> Identifier les produits avec des écarts de prix significatifs entre le prix UCB attendu et le prix détecté en magasin.
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default ProductTab;