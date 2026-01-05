// components/charts/LineChartDot.jsx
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
 * Composant générique pour les graphiques linéaires avec points
 * Supporte les lignes simples, multiples, et les aires sous la courbe
 */
export const LineChartDot = React.memo(({
  data,
  lines,
  xKey,
  title = '',
  xAxisTitle = '',
  yAxisTitle = '',
  loading = false,
  error = null,
  height = 400,
  showPoints = true,
  showArea = false,
  smoothLines = false,
  xAxisType = 'category',
  onPointClick,
  exportId,
  sx = {}
}) => {
  const plotData = useMemo(() => {
    if (!data || !Array.isArray(data) || data.length === 0) return [];

    return lines.map((line, index) => {
      const lineData = {
        type: showArea ? 'scatter' : 'scatter',
        mode: showPoints ? 'lines+markers' : 'lines',
        name: line.label,
        x: data.map(item => item[xKey]),
        y: data.map(item => item[line.dataKey]),
        line: {
          color: line.color || `hsl(${index * 60}, 70%, 50%)`,
          width: line.width || 3,
          shape: smoothLines ? 'spline' : 'linear',
          dash: line.dashStyle
        },
        marker: showPoints ? {
          size: line.markerSize || 6,
          color: line.markerColor || line.color || `hsl(${index * 60}, 70%, 50%)`,
          symbol: line.markerSymbol || 'circle',
          line: {
            width: 1,
            color: 'white'
          }
        } : { size: 0 },
        hovertemplate: line.hovertemplate || 
          `<b>${xKey}: %{x}</b><br>${line.label}: %{y}<extra></extra>`,
        ...(showArea && {
          fill: 'tozeroy',
          fillcolor: `rgba(${hexToRgb(line.color || `hsl(${index * 60}, 70%, 50%)`)}, 0.2)`
        }),
        ...(onPointClick && {
          clickmode: 'event',
          customdata: data.map((item, idx) => ({
            originalItem: item,
            pointIndex: idx,
            lineConfig: line
          }))
        })
      };

      return lineData;
    });
  }, [data, xKey, lines, showPoints, showArea, smoothLines, onPointClick]);

  // Fonction utilitaire pour convertir hex en rgba
  const hexToRgb = (hex) => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? 
      `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}` : 
      '100, 100, 100';
  };

  const layout = useMemo(() => ({
    title: {
      text: title,
      font: { size: 16, weight: 'bold' }
    },
    xaxis: {
      title: xAxisTitle,
      type: xAxisType,
      tickangle: xAxisType === 'category' && data && data.length > 8 ? -45 : 0,
      tickfont: { size: 12 },
      gridcolor: 'rgba(0,0,0,0.05)',
      showgrid: true
    },
    yaxis: {
      title: yAxisTitle,
      gridcolor: 'rgba(0,0,0,0.05)',
      showgrid: true
    },
    legend: {
      orientation: 'h',
      y: -0.2,
      x: 0.5,
      xanchor: 'center'
    },
    height,
    margin: { t: title ? 60 : 40, r: 30, b: 100, l: 50 },
    paper_bgcolor: 'white',
    plot_bgcolor: 'white',
    font: { color: 'black' },
    hovermode: 'closest'
  }), [title, xAxisTitle, yAxisTitle, xAxisType, height, data]);

  const handleClick = (event) => {
    if (onPointClick && event.points && event.points.length > 0) {
      const point = event.points[0];
      onPointClick({
        xValue: point.x,
        yValue: point.y,
        lineLabel: point.data.name,
        pointIndex: point.pointNumber,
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
        onClick={onPointClick ? handleClick : undefined}
      />
    </Box>
  );
});

LineChartDot.propTypes = {
  data: PropTypes.arrayOf(PropTypes.object).isRequired,
  lines: PropTypes.arrayOf(PropTypes.shape({
    dataKey: PropTypes.string.isRequired,
    label: PropTypes.string.isRequired,
    color: PropTypes.string,
    width: PropTypes.number,
    markerSize: PropTypes.number,
    markerColor: PropTypes.string,
    markerSymbol: PropTypes.string,
    dashStyle: PropTypes.string,
    hovertemplate: PropTypes.string
  })).isRequired,
  xKey: PropTypes.string.isRequired,
  title: PropTypes.string,
  xAxisTitle: PropTypes.string,
  yAxisTitle: PropTypes.string,
  loading: PropTypes.bool,
  error: PropTypes.instanceOf(Error),
  height: PropTypes.number,
  showPoints: PropTypes.bool,
  showArea: PropTypes.bool,
  smoothLines: PropTypes.bool,
  xAxisType: PropTypes.oneOf(['category', 'date', 'linear']),
  onPointClick: PropTypes.func,
  exportId: PropTypes.string,
  sx: PropTypes.object
};

LineChartDot.defaultProps = {
  height: 400,
  showPoints: true,
  showArea: false,
  smoothLines: false,
  xAxisType: 'category'
};

LineChartDot.displayName = 'LineChartDot';
