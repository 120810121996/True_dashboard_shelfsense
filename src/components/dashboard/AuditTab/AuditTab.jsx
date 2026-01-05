// app/components/dashboard/AuditTab/AuditTab.jsx
import React from 'react';
import {
  Grid,
  Card,
  CardContent,
  Typography,
  Box,
  Alert,
  Button,
} from '@mui/material';
import {
  Assessment as AuditIcon,
  People as UserIcon,
  Store as StoreIcon,
  Download as DownloadIcon,
} from '@mui/icons-material';

// Import des composants chart réutilisables
import { KpiCard } from '../../../components/common/Charts/KpiCard';
import { BarChart } from '../../../components/common/Charts/BarChart';
import { LineChartDot } from '../../../components/common/Charts/LineChartDot';

// Import des hooks de données
import { 
  useAuditKPIs, 
  useDailyAuditTrend, 
  useMonthlyAuditTrend, 
  useTopUsers, 
  useTopZones,
  useBottomUsers,
  useBottomZones 
} from '../../../hooks/useDashboardData';

// Fonction utilitaire pour exporter en PNG (identique à celle de ProductTab)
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

export const AuditTab = ({ apiFilters, filters }) => {
  // Hooks de données
  const { data: kpisData, isLoading: kpisLoading, error: kpisError } = useAuditKPIs(apiFilters);
  const { data: dailyTrendData, isLoading: dailyLoading } = useDailyAuditTrend(apiFilters);
  const { data: monthlyTrendData, isLoading: monthlyLoading } = useMonthlyAuditTrend(apiFilters);
  const { data: topUsersData, isLoading: usersLoading } = useTopUsers(apiFilters, 10);
  const { data: topZonesData, isLoading: zonesLoading } = useTopZones(apiFilters, 10);
  const { data: bottomUsersData, isLoading: bottomUsersLoading } = useBottomUsers(apiFilters, 10);
  const { data: bottomZonesData, isLoading: bottomZonesLoading } = useBottomZones(apiFilters, 10);

  // Fonctions d'export PNG pour chaque graphique
  const handleExportDailyTrendPNG = () => {
    exportChartAsPNG('daily-trend-chart', 'evolution_journaliere_audits');
  };

  const handleExportMonthlyTrendPNG = () => {
    exportChartAsPNG('monthly-trend-chart', 'evolution_mensuelle_audits');
  };

  const handleExportTopUsersPNG = () => {
    exportChartAsPNG('top-users-chart', 'top_utilisateurs_audits');
  };

  const handleExportTopZonesPNG = () => {
    exportChartAsPNG('top-zones-chart', 'top_zones_audits');
  };

  const handleExportBottomUsersPNG = () => {
    exportChartAsPNG('bottom-users-chart', 'derniers_utilisateurs_audits');
  };

  const handleExportBottomZonesPNG = () => {
    exportChartAsPNG('bottom-zones-chart', 'dernieres_zones_audits');
  };

  // Gestion d'erreur
  if (kpisError) {
    return (
      <Alert severity="error" sx={{ mt: 2 }}>
        Erreur lors du chargement des données audit: {kpisError.message}
      </Alert>
    );
  }

  return (
    <Box>
      {/* KPIs - 3 Boxes avec KpiCard réutilisable */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {/* KPI 1: Total Audits */}
        <Grid item xs={12} sm={6} md={4}>
          <KpiCard
            title="Total Audits"
            value={kpisData?.data?.total_audits || 0}
            subtitle="Audits effectués"
            icon={<AuditIcon />}
            color="primary"
            loading={kpisLoading}
            /*tooltip="Nombre total d'audits réalisés"*/
          />
        </Grid>

        {/* KPI 2: Utilisateurs */}
        <Grid item xs={12} sm={6} md={4}>
          <KpiCard
            title="Utilisateurs"
            value={kpisData?.data?.unique_users || 0}
            subtitle="Users ayant audité"
            icon={<UserIcon />}
            color='secondary'
            loading={kpisLoading}
            /*tooltip="Nombre d'utilisateurs distincts ayant effectué des audits"*/
          />
        </Grid>

        {/* KPI 3: Magasins Audités */}
        <Grid item xs={12} sm={6} md={4}>
          <KpiCard
            title="Magasins Audités"
            value={kpisData?.data?.unique_stores || 0}
            subtitle="Stores concernés"
            icon={<StoreIcon />}
            color="success"
            loading={kpisLoading}
            /*tooltip="Nombre de magasins distincts audités"*/
          />
        </Grid>
      </Grid>

      {/* Graphiques */}
      <Grid container spacing={3}>
        {/* Graphique 1: Évolution Journalière avec LineChartDot */}
        <Grid item xs={12} lg={6}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                <Typography variant="h6" gutterBottom>
                  Évolution Journalière des Audits
                </Typography>
                <Button startIcon={<DownloadIcon />} size="small" onClick={handleExportDailyTrendPNG}>
                  PNG
                </Button>
              </Box>
              
              <LineChartDot
                data={dailyTrendData?.data || []}
                xKey="date"
                lines={[
                  {
                    dataKey: 'audit_count',
                    label: 'Audits par jour',
                    color: '#1976d2',
                    width: 3,
                    markerSize: 6,
                    showPoints: true,
                    smoothLines: false,
                    hovertemplate: '<b>Date:</b> %{x}<br>Audits: %{y}<extra></extra>'
                  }
                ]}
                title=""
                xAxisTitle="Dates"
                yAxisTitle="Nombre d'audits"
                loading={dailyLoading}
                height={300}
                xAxisType="date"
                exportId="daily-trend-chart"
                sx={{
                  '& .js-plotly-plot': {
                    width: '100% !important'
                  }
                }}
              />
            </CardContent>
          </Card>
        </Grid>

        {/* Graphique 2: Évolution Mensuelle avec BarChart */}
        <Grid item xs={12} lg={6}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                <Typography variant="h6" gutterBottom>
                  Évolution Mensuelle des Audits
                </Typography>
                <Button startIcon={<DownloadIcon />} size="small" onClick={handleExportMonthlyTrendPNG}>
                  PNG
                </Button>
              </Box>
              
              <BarChart
                data={monthlyTrendData?.data || []}
                xKey="month"
                bars={[
                  {
                    dataKey: 'audit_count',
                    label: 'Audits par mois',
                    color: '#001881ff',
                    hovertemplate: '<b>Mois:</b> %{x}<br>Audits: %{y}<br>Part: %{text}<extra></extra>'
                  }
                ]}
                title=""
                xAxisTitle="Mois"
                yAxisTitle="Nombre d'audits"
                loading={monthlyLoading}
                type="simple"
                height={300}
                barGap={0.3}
                showPercentages={true}
                exportId="monthly-trend-chart"
                sx={{
                  '& .js-plotly-plot': {
                    width: '100% !important'
                  }
                }}
              />
            </CardContent>
          </Card>
        </Grid>

        {/* Graphique 3: Top 10 Users (PLUS d'audits) avec BarChart */}
        <Grid item xs={12} lg={6}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                <Typography variant="h6" gutterBottom>
                  Utilisateurs les plus actifs
                </Typography>
                <Button startIcon={<DownloadIcon />} size="small" onClick={handleExportTopUsersPNG}>
                  PNG
                </Button>
              </Box>
              
              <BarChart
                data={topUsersData?.data || []}
                xKey="user_name"
                bars={[
                  {
                    dataKey: 'audit_count',
                    label: "Nombre d'audits",
                    color: '#2e7d32',
                    hovertemplate: '<b>Utilisateur:</b> %{x}<br>Audits: %{y}<br>Part: %{text}<extra></extra>'
                  }
                ]}
                title=""
                xAxisTitle="Utilisateurs"
                yAxisTitle="Nombre d'audits"
                loading={usersLoading}
                type="simple"
                height={300}
                barGap={0.3}
                showPercentages={true}
                exportId="top-users-chart"
                sx={{
                  '& .js-plotly-plot': {
                    width: '100% !important'
                  }
                }}
              />
            </CardContent>
          </Card>
        </Grid>

        {/* Graphique 4: Top 10 Zones (PLUS d'audits) avec BarChart */}
        <Grid item xs={12} lg={6}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                <Typography variant="h6" gutterBottom>
                  Zones les plus auditées
                </Typography>
                <Button startIcon={<DownloadIcon />} size="small" onClick={handleExportTopZonesPNG}>
                  PNG
                </Button>
              </Box>
              
              <BarChart
                data={topZonesData?.data || []}
                xKey="zone_name"
                bars={[
                  {
                    dataKey: 'audit_count',
                    label: "Nombre d'audits",
                    color: '#ed6c02',
                    hovertemplate: '<b>Zone:</b> %{x}<br>Audits: %{y}<br>Part: %{text}<extra></extra>'
                  }
                ]}
                title=""
                xAxisTitle="Zones"
                yAxisTitle="Nombre d'audits"
                loading={zonesLoading}
                type="simple"
                height={300}
                barGap={0.3}
                showPercentages={true}
                exportId="top-zones-chart"
                sx={{
                  '& .js-plotly-plot': {
                    width: '100% !important'
                  }
                }}
              />
            </CardContent>
          </Card>
        </Grid>

        {/* Graphique 5: Bottom 10 Users (MOINS d'audits) avec BarChart */}
        <Grid item xs={12} lg={6}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                <Typography variant="h6" gutterBottom>
                  Utilisateurs les moins actifs
                </Typography>
                <Button startIcon={<DownloadIcon />} size="small" onClick={handleExportBottomUsersPNG}>
                  PNG
                </Button>
              </Box>
              
              <BarChart
                data={bottomUsersData?.data || []}
                xKey="user_name"
                bars={[
                  {
                    dataKey: 'audit_count',
                    label: "Nombre d'audits",
                    color: '#001881ff',
                    hovertemplate: '<b>Utilisateur:</b> %{x}<br>Audits: %{y}<br>Part: %{text}<extra></extra>'
                  }
                ]}
                title=""
                xAxisTitle="Utilisateurs"
                yAxisTitle="Nombre d'audits"
                loading={bottomUsersLoading}
                type="simple"
                height={300}
                barGap={0.3}
                showPercentages={true}
                exportId="bottom-users-chart"
                sx={{
                  '& .js-plotly-plot': {
                    width: '100% !important'
                  }
                }}
              />
            </CardContent>
          </Card>
        </Grid>

        {/* Graphique 6: Bottom 10 Zones (MOINS d'audits) avec BarChart */}
        <Grid item xs={12} lg={6}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                <Typography variant="h6" gutterBottom>
                  Zones les moins auditées
                </Typography>
                <Button startIcon={<DownloadIcon />} size="small" onClick={handleExportBottomZonesPNG}>
                  PNG
                </Button>
              </Box>
              
              <BarChart
                data={bottomZonesData?.data || []}
                xKey="zone_name"
                bars={[
                  {
                    dataKey: 'audit_count',
                    label: "Nombre d'audits",
                    color: '#1976d2',
                    hovertemplate: '<b>Zone:</b> %{x}<br>Audits: %{y}<br>Part: %{text}<extra></extra>'
                  }
                ]}
                title=""
                xAxisTitle="Zones"
                yAxisTitle="Nombre d'audits"
                loading={bottomZonesLoading}
                type="simple"
                height={300}
                barGap={0.3}
                showPercentages={true}
                exportId="bottom-zones-chart"
                sx={{
                  '& .js-plotly-plot': {
                    width: '100% !important'
                  }
                }}
              />
            </CardContent>
          </Card>
        </Grid>
      </Grid>

     
    </Box>
  );
};

export default AuditTab;