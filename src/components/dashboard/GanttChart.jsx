// app/components/dashboard/GanttChart.jsx
import React from 'react';
import { Box, Typography, Paper, useTheme } from '@mui/material';
import { ResponsivePlot } from '../common/Charts/ResponsivePlot';

const GanttChart = ({ timelineData, loading, height = 600 }) => {
  const theme = useTheme();

  if (loading) {
    return <Box>Chargement...</Box>;
  }

  if (!timelineData || timelineData.length === 0) {
    return <Typography>Aucune donnée de timeline</Typography>;
  }

  // Préparation des données pour Plotly
  const ganttTraces = timelineData.map((item, index) => ({
    type: 'bar',
    x: [item.periode_debut, item.periode_fin],
    y: [item.magasin],
    base: item.periode_debut,
    name: item.marque,
    marker: {
      color: getStatusColor(item.statut_prix, theme),
      opacity: 0.8,
      line: {
        width: 2,
        color: theme.palette.common.white
      }
    },
    width: 0.6,
    hoverinfo: 'text',
    hovertext: `
      <b>${item.marque} - ${item.magasin}</b><br>
      Période: ${formatDate(item.periode_debut)} à ${formatDate(item.periode_fin)}<br>
      ${item.nb_audits} audit(s) réalisé(s)<br>
      Statut: ${getStatusLabel(item.statut_prix)}
    `
  }));

  return (
    <Paper sx={{ p: 2, height }}>
      <Typography variant="h6" gutterBottom>
        Timeline de Présence - Diagramme de Gantt
      </Typography>
      
      <ResponsivePlot
        data={ganttTraces}
        layout={{
          height: Math.max(400, timelineData.length * 40), // Hauteur adaptative
          barmode: 'stack',
          showlegend: true,
          legend: {
            orientation: 'h',
            y: -0.2,
            x: 0.5,
            xanchor: 'center'
          },
          xaxis: {
            title: 'Période',
            type: 'date',
            tickformat: '%d %b %Y',
            rangeslider: {
              visible: true,
              thickness: 0.1
            }
          },
          yaxis: {
            title: 'Magasins',
            type: 'category',
            automargin: true,
            tickangle: 0
          },
          margin: {
            l: 200,  // Large marge gauche pour les noms de magasins
            r: 50,
            t: 60,
            b: 100
          },
          plot_bgcolor: theme.palette.background.default,
          paper_bgcolor: theme.palette.background.paper
        }}
        config={{
          displayModeBar: true,
          modeBarButtonsToAdd: ['zoom2d', 'pan2d', 'resetScale2d'],
          responsive: true
        }}
      />
    </Paper>
  );
};

// Helper functions
const getStatusColor = (statut, theme) => {
  const colors = {
    conforme: theme.palette.success.main,
    ecart_leger: theme.palette.warning.main,
    ecart_important: theme.palette.error.main,
    absent: theme.palette.grey[400],
    promotion: theme.palette.info.main
  };
  return colors[statut] || theme.palette.grey[500];
};

const getStatusLabel = (statut) => {
  const labels = {
    conforme: 'Prix conforme',
    ecart_leger: 'Écart léger (<10%)',
    ecart_important: 'Écart important (>10%)',
    absent: 'Produit absent',
    promotion: 'Promotion détectée'
  };
  return labels[statut] || 'Statut inconnu';
};

const formatDate = (dateStr) => {
  return new Date(dateStr).toLocaleDateString('fr-FR');
};

export default GanttChart;