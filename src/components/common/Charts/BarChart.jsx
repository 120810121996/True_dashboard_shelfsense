// components/charts/BarChart.jsx
import React, { useMemo } from 'react';
import PropTypes from 'prop-types';
import {
  Box,
  Typography,
  CircularProgress,
  Alert
} from '@mui/material';
import { ResponsivePlot } from './ResponsivePlot';

/**
 * Composant générique pour les graphiques à barres
 * Supporte les barres groupées, empilées ou simples
 * Affiche les pourcentages au-dessus des barres (comme dans ton code original)
 */
export const BarChart = React.memo(({
  data,
  xKey,
  bars,
  type = 'grouped',
  title = '',
  xAxisTitle = '',
  yAxisTitle = '',
  loading = false,
  error = null,
  height = 400,
  showLegend = true,
  barGap = 0.1,
  barGroupGap = 0.1,
  showPercentages = false,  // NOUVELLE PROP : pour afficher les pourcentages
  onBarClick,
  exportId,
  sx = {}
}) => {
  // Calcul des pourcentages si nécessaire
  const { plotData, totalValues } = useMemo(() => {
    if (!data || !Array.isArray(data) || data.length === 0) return { plotData: [], totalValues: {} };

    // Calculer les totaux pour chaque série si on veut afficher les pourcentages
    const totals = {};
    if (showPercentages) {
      bars.forEach(bar => {
        const total = data.reduce((sum, item) => sum + (item[bar.dataKey] || 0), 0);
        totals[bar.dataKey] = total;
      });
    }

    const plotDataArray = bars.map((bar, index) => {
      const barData = {
        type: 'bar',
        name: bar.label,
        x: data.map(item => item[xKey]),
        y: data.map(item => item[bar.dataKey]),
        marker: {
          color: bar.color || `hsl(${index * 60}, 70%, 50%)`,
          line: {
            width: 1,
            color: 'white'
          }
        },
        hovertemplate: bar.hovertemplate || 
          `<b>%{x}</b><br>${bar.label}: %{y}<extra></extra>`,
        ...(onBarClick && {
          clickmode: 'event',
          customdata: data.map((item, idx) => ({
            originalItem: item,
            barIndex: idx,
            barConfig: bar
          }))
        })
      };

      // AJOUT : Affichage des pourcentages au-dessus des barres
      if (showPercentages && totals[bar.dataKey] > 0) {
        barData.text = data.map(item => {
          const value = item[bar.dataKey] || 0;
          const percentage = ((value / totals[bar.dataKey]) * 100).toFixed(1);
          return `${percentage}%`;
        });
        barData.textposition = 'outside';
        barData.textfont = {
          color: 'black',
          size: 14,
          family: 'Arial, sans-serif',
          weight: 'bold'
        };
      } else if (bar.showValue) {
        // Conserver l'affichage des valeurs brutes si demandé
        barData.text = data.map(item => item[bar.dataKey]);
        barData.textposition = 'outside';
      }

      return barData;
    });

    return { plotData: plotDataArray, totalValues: totals };
  }, [data, xKey, bars, showPercentages, onBarClick]);

  // Calcul de l'axe Y avec marge pour les pourcentages
  const yAxisConfig = useMemo(() => {
    const baseConfig = {
      title: yAxisTitle,
      gridcolor: 'rgba(0,0,0,0.05)'
    };

    // Si on affiche les pourcentages, on augmente la marge supérieure
    if (showPercentages && data && data.length > 0) {
      const maxValues = bars.map(bar => 
        Math.max(...data.map(item => item[bar.dataKey] || 0))
      );
      const maxValue = Math.max(...maxValues);
      
      // Augmenter la plage de l'axe Y pour faire de la place pour les pourcentages
      return {
        ...baseConfig,
        range: [0, maxValue * 1.15] // +15% pour l'espace des pourcentages
      };
    }

    return baseConfig;
  }, [yAxisTitle, showPercentages, data, bars]);

  const layout = useMemo(() => ({
    barmode: type,
    title: {
      text: title,
      font: { size: 16, weight: 'bold' }
    },
    xaxis: {
      title: xAxisTitle,
      type: 'category',
      tickangle: data && data.length > 5 ? -45 : 0,
      tickfont: { size: 12 }
    },
    yaxis: yAxisConfig,
    legend: showLegend ? {
      orientation: 'h',
      y: -0.2,
      x: 0.5,
      xanchor: 'center'
    } : { showlegend: false },
    bargap: barGap,
    bargroupgap: barGroupGap,
    height,
    margin: { t: title ? 60 : 40, r: 30, b: 100, l: 50 },
    paper_bgcolor: 'white',
    plot_bgcolor: 'white',
    font: { color: 'black' },
    hovermode: 'closest'
  }), [title, xAxisTitle, yAxisConfig, type, showLegend, barGap, barGroupGap, height, data]);

  const handleClick = (event) => {
    if (onBarClick && event.points && event.points.length > 0) {
      const point = event.points[0];
      onBarClick({
        xValue: point.x,
        yValue: point.y,
        barLabel: point.data.name,
        originalData: point.customdata?.originalItem
      });
    }
  };

  if (error) {
    return (
      <Alert severity="error" sx={{ height: `${height}px`, display: 'flex', alignItems: 'center' }}>
        Erreur: {error.message}
      </Alert>
    );
  }

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: `${height}px` }}>
        <CircularProgress />
      </Box>
    );
  }

  if (!data || data.length === 0) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: `${height}px` }}>
        <Typography color="text.secondary">
          Aucune donnée disponible
        </Typography>
      </Box>
    );
  }

  return (
    <Box sx={sx} id={exportId}>
      <ResponsivePlot
        data={plotData}
        layout={layout}
        config={{
          displayModeBar: false,
          modeBarButtonsToRemove: ['lasso2d', 'select2d'],
          responsive: true
        }}
        onClick={onBarClick ? handleClick : undefined}
      />
    </Box>
  );
});

BarChart.propTypes = {
  data: PropTypes.arrayOf(PropTypes.object).isRequired,
  xKey: PropTypes.string.isRequired,
  bars: PropTypes.arrayOf(PropTypes.shape({
    dataKey: PropTypes.string.isRequired,
    label: PropTypes.string.isRequired,
    color: PropTypes.string,
    showValue: PropTypes.bool,
    showPercentage: PropTypes.bool, // NOUVELLE PROP pour contrôle individuel
    hovertemplate: PropTypes.string
  })).isRequired,
  type: PropTypes.oneOf(['grouped', 'stacked', 'relative']),
  title: PropTypes.string,
  xAxisTitle: PropTypes.string,
  yAxisTitle: PropTypes.string,
  loading: PropTypes.bool,
  error: PropTypes.instanceOf(Error),
  height: PropTypes.number,
  showLegend: PropTypes.bool,
  barGap: PropTypes.number,
  barGroupGap: PropTypes.number,
  showPercentages: PropTypes.bool, // NOUVELLE PROP globale
  onBarClick: PropTypes.func,
  exportId: PropTypes.string,
  sx: PropTypes.object
};

BarChart.defaultProps = {
  type: 'grouped',
  height: 400,
  showLegend: true,
  barGap: 0.1,
  barGroupGap: 0.1,
  showPercentages: false // Par défaut, pas de pourcentages
};

BarChart.displayName = 'BarChart';
