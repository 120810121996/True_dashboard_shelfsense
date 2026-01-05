// components/charts/ScatterPlot.jsx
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
 * Composant générique pour les graphiques de type scatter plot
 * Supporte les points avec couleurs, tailles et formes variables
 */
export const ScatterPlot = React.memo(({
  data,
  xKey,
  yKey,
  colorKey,
  sizeKey,
  shapeKey,
  title = '',
  xAxisTitle = '',
  yAxisTitle = '',
  loading = false,
  error = null,
  height = 400,
  showLegend = true,
  onPointClick,
  colorScale = 'viridis',
  sizeRange = [6, 20],
  shapes = ['circle', 'square', 'diamond', 'triangle-up', 'triangle-down', 'cross', 'x'],
  customColors,
  exportId,
  sx = {}
}) => {
  // Préparation des données pour Plotly
  const plotData = useMemo(() => {
    if (!data || !Array.isArray(data) || data.length === 0) return [];

    // Déterminer les couleurs
    let colors = [];
    if (colorKey && customColors) {
      colors = data.map(item => customColors[item[colorKey]] || '#1976d2');
    } else if (colorKey) {
      const uniqueValues = [...new Set(data.map(item => item[colorKey]))];
      const colorPalette = getColorPalette(colorScale, uniqueValues.length);
      const valueToColor = {};
      uniqueValues.forEach((value, index) => {
        valueToColor[value] = colorPalette[index % colorPalette.length];
      });
      colors = data.map(item => valueToColor[item[colorKey]] || '#1976d2');
    } else {
      colors = Array(data.length).fill('#1976d2');
    }

    // Déterminer les tailles
    const sizes = sizeKey 
      ? normalizeSizes(data.map(item => item[sizeKey] || 1), sizeRange[0], sizeRange[1])
      : Array(data.length).fill(sizeRange[0]);

    // Déterminer les formes
    const symbols = shapeKey 
      ? data.map(item => {
          const shapesList = Array.isArray(shapes) ? shapes : ['circle'];
          const index = Math.abs(String(item[shapeKey]).hashCode()) % shapesList.length;
          return shapesList[index];
        })
      : Array(data.length).fill('circle');

    return [{
      type: 'scatter',
      mode: 'markers',
      x: data.map(item => item[xKey]),
      y: data.map(item => item[yKey]),
      marker: {
        size: sizes,
        color: colors,
        symbol: symbols,
        line: {
          color: 'white',
          width: 1
        },
        opacity: 0.8
      },
      text: data.map(item => item.label || ''),
      hovertemplate: '%{text}<br>' +
                    `${xAxisTitle || xKey}: %{x}<br>` +
                    `${yAxisTitle || yKey}: %{y}<br>` +
                    (colorKey ? `${colorKey}: %{customdata[0]}<br>` : '') +
                    (sizeKey ? `${sizeKey}: %{customdata[1]}<br>` : '') +
                    '<extra></extra>',
      customdata: data.map(item => [
        colorKey ? item[colorKey] : null,
        sizeKey ? item[sizeKey] : null
      ]),
      ...(onPointClick && {
        clickmode: 'event'
      })
    }];
  }, [data, xKey, yKey, colorKey, sizeKey, shapeKey, colorScale, sizeRange, shapes, customColors, xAxisTitle, yAxisTitle, onPointClick]);

  // Layout configuration
  const layout = useMemo(() => ({
    title: {
      text: title,
      font: { size: 16, weight: 'bold' }
    },
    xaxis: {
      title: xAxisTitle,
      type: 'linear',
      gridcolor: 'rgba(0,0,0,0.05)',
      zeroline: false
    },
    yaxis: {
      title: yAxisTitle,
      gridcolor: 'rgba(0,0,0,0.05)',
      zeroline: false
    },
    showlegend: showLegend,
    legend: showLegend ? {
      orientation: 'h',
      y: -0.2,
      x: 0.5,
      xanchor: 'center'
    } : undefined,
    height,
    margin: { t: title ? 60 : 40, r: 30, b: 80, l: 80 },
    paper_bgcolor: 'white',
    plot_bgcolor: 'white',
    font: { color: 'black' },
    hovermode: 'closest'
  }), [title, xAxisTitle, yAxisTitle, showLegend, height]);

  // Gestion du clic sur un point
  const handleClick = (event) => {
    if (onPointClick && event.points && event.points.length > 0) {
      const point = event.points[0];
      const pointIndex = point.pointNumber;
      onPointClick({
        xValue: point.x,
        yValue: point.y,
        pointIndex,
        originalData: data[pointIndex],
        xKey,
        yKey,
        colorValue: colorKey ? data[pointIndex][colorKey] : null,
        sizeValue: sizeKey ? data[pointIndex][sizeKey] : null
      });
    }
  };

  // Fonctions utilitaires
  const normalizeSizes = (values, minSize, maxSize) => {
    if (!values || values.length === 0) return Array(data.length).fill(minSize);
    
    const minVal = Math.min(...values);
    const maxVal = Math.max(...values);
    const range = maxVal - minVal;
    
    if (range === 0) return Array(values.length).fill((minSize + maxSize) / 2);
    
    return values.map(val => 
      minSize + ((val - minVal) / range) * (maxSize - minSize)
    );
  };

  const getColorPalette = (scaleName, count) => {
    const palettes = {
      viridis: [
        '#440154', '#482878', '#3e4989', '#31688e', '#26828e',
        '#1f9e89', '#35b779', '#6ece58', '#b5de2b', '#fde725'
      ],
      plasma: [
        '#0d0887', '#46039f', '#7201a8', '#9c179e', '#bd3786',
        '#d8576b', '#ed7953', '#fb9f3a', '#fdca26', '#f0f921'
      ],
      set1: [
        '#e41a1c', '#377eb8', '#4daf4a', '#984ea3', '#ff7f00',
        '#ffff33', '#a65628', '#f781bf', '#999999'
      ],
      set2: [
        '#66c2a5', '#fc8d62', '#8da0cb', '#e78ac3', '#a6d854',
        '#ffd92f', '#e5c494', '#b3b3b3'
      ],
      category10: [
        '#1f77b4', '#ff7f0e', '#2ca02c', '#d62728', '#9467bd',
        '#8c564b', '#e377c2', '#7f7f7f', '#bcbd22', '#17becf'
      ]
    };
    
    const palette = palettes[scaleName] || palettes.viridis;
    return palette.slice(0, Math.min(count, palette.length));
  };

  // Ajouter hashCode à String pour déterminer la forme
  if (!String.prototype.hashCode) {
    String.prototype.hashCode = function() {
      let hash = 0;
      for (let i = 0; i < this.length; i++) {
        const char = this.charCodeAt(i);
        hash = ((hash << 5) - hash) + char;
        hash = hash & hash;
      }
      return hash;
    };
  }

  // États d'erreur et de chargement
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
        onClick={onPointClick ? handleClick : undefined}
      />
    </Box>
  );
});

ScatterPlot.propTypes = {
  data: PropTypes.arrayOf(PropTypes.object).isRequired,
  xKey: PropTypes.string.isRequired,
  yKey: PropTypes.string.isRequired,
  colorKey: PropTypes.string,
  sizeKey: PropTypes.string,
  shapeKey: PropTypes.string,
  title: PropTypes.string,
  xAxisTitle: PropTypes.string,
  yAxisTitle: PropTypes.string,
  loading: PropTypes.bool,
  error: PropTypes.instanceOf(Error),
  height: PropTypes.number,
  showLegend: PropTypes.bool,
  onPointClick: PropTypes.func,
  colorScale: PropTypes.oneOf(['viridis', 'plasma', 'set1', 'set2', 'category10']),
  sizeRange: PropTypes.arrayOf(PropTypes.number),
  shapes: PropTypes.arrayOf(PropTypes.string),
  customColors: PropTypes.object,
  exportId: PropTypes.string,
  sx: PropTypes.object
};

ScatterPlot.defaultProps = {
  height: 400,
  showLegend: true,
  colorScale: 'viridis',
  sizeRange: [6, 20],
  shapes: ['circle', 'square', 'diamond', 'triangle-up', 'triangle-down', 'cross', 'x']
};

ScatterPlot.displayName = 'ScatterPlot';
