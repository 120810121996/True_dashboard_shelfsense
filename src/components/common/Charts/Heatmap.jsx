// components/charts/Heatmap.jsx
import React, { useMemo, useState } from 'react';
import PropTypes from 'prop-types';
import {
  Box,
  Typography,
  Tooltip as MuiTooltip,
  useTheme,
  CircularProgress,
  Alert
} from '@mui/material';

/**
 * Composant Heatmap générique pour visualiser des matrices de données
 * Supporte les heatmaps 2D avec axes personnalisables
 */
export const Heatmap = React.memo(({
  data,
  xAxis,
  yAxis,
  valueKey,
  colorScale = 'viridis',
  title = '',
  loading = false,
  error = null,
  cellSize = 40,
  showTooltip = true,
  tooltipFormatter,
  onClick,
  legendConfig,
  sx = {}
}) => {
  const theme = useTheme();
  const [hoveredCell, setHoveredCell] = useState(null);

  // Création d'une map pour accès rapide aux données
  const dataMap = useMemo(() => {
    const map = {};
    data?.forEach(item => {
      const key = `${item[xAxis.key]}-${item[yAxis.key]}`;
      map[key] = item;
    });
    return map;
  }, [data, xAxis.key, yAxis.key]);

  // Normalisation des valeurs pour le gradient de couleur
  const { minValue, maxValue, normalizedData } = useMemo(() => {
    if (!data || data.length === 0) return { minValue: 0, maxValue: 1, normalizedData: [] };

    const values = data.map(item => item[valueKey]).filter(v => v != null);
    const min = Math.min(...values);
    const max = Math.max(...values);

    const normalized = data.map(item => ({
      ...item,
      normalizedValue: max !== min ? (item[valueKey] - min) / (max - min) : 0.5
    }));

    return { minValue: min, maxValue: max, normalizedData: normalized };
  }, [data, valueKey]);

  // Fonction pour obtenir la couleur en fonction de la valeur normalisée
  const getCellColor = (normalizedValue) => {
    const colorScales = {
      viridis: (t) => `rgb(${Math.round(68 + 158 * t)}, ${Math.round(1 + 186 * t)}, ${Math.round(84 + 143 * t)})`,
      plasma: (t) => `rgb(${Math.round(240 - 100 * t)}, ${Math.round(249 - 200 * t)}, ${Math.round(33 + 170 * t)})`,
      blues: (t) => `rgb(${Math.round(247 - 200 * t)}, ${Math.round(251 - 200 * t)}, ${Math.round(255 - 200 * t)})`,
      reds: (t) => `rgb(${Math.round(255 - 200 * t)}, ${Math.round(245 - 200 * t)}, ${Math.round(240 - 200 * t)})`,
      greens: (t) => `rgb(${Math.round(247 - 200 * t)}, ${Math.round(252 - 200 * t)}, ${Math.round(245 - 200 * t)})`
    };

    const scale = colorScales[colorScale] || colorScales.viridis;
    return scale(normalizedValue);
  };

  const renderCell = (xValue, yValue) => {
    const key = `${xValue}-${yValue}`;
    const cellData = dataMap[key];
    const normalizedValue = cellData?.normalizedValue || 0;
    const actualValue = cellData?.[valueKey];

    const cellContent = (
      <Box
        sx={{
          width: cellSize,
          height: cellSize,
          backgroundColor: getCellColor(normalizedValue),
          border: `1px solid ${theme.palette.divider}`,
          borderRadius: 1,
          cursor: onClick ? 'pointer' : 'default',
          transition: 'all 0.2s ease',
          opacity: cellData ? 1 : 0.3,
          '&:hover': {
            transform: 'scale(1.1)',
            zIndex: 2,
            boxShadow: theme.shadows[3]
          }
        }}
        onMouseEnter={() => setHoveredCell(key)}
        onMouseLeave={() => setHoveredCell(null)}
        onClick={() => cellData && onClick && onClick(cellData)}
      />
    );

    if (!showTooltip || !cellData) return cellContent;

    const tooltipContent = tooltipFormatter 
      ? tooltipFormatter(cellData, xAxis, yAxis)
      : (
        <Box sx={{ p: 1 }}>
          <Typography variant="subtitle2" fontWeight="bold">
            {xAxis.label || xAxis.key}: {xValue}
          </Typography>
          <Typography variant="subtitle2" fontWeight="bold">
            {yAxis.label || yAxis.key}: {yValue}
          </Typography>
          <Typography variant="body2">
            Valeur: {actualValue}
          </Typography>
        </Box>
      );

    return (
      <MuiTooltip
        key={key}
        title={tooltipContent}
        arrow
        placement="top"
      >
        {cellContent}
      </MuiTooltip>
    );
  };

  if (error) {
    return (
      <Alert severity="error">
        Erreur lors du chargement du heatmap: {error.message}
      </Alert>
    );
  }

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: 400 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (!data || data.length === 0) {
    return (
      <Box sx={{ textAlign: 'center', py: 4 }}>
        <Typography color="text.secondary">
          Aucune donnée disponible pour le heatmap
        </Typography>
      </Box>
    );
  }

  return (
    <Box sx={sx}>
      {title && (
        <Typography variant="h6" gutterBottom>
          {title}
        </Typography>
      )}

      <Box sx={{ overflow: 'auto' }}>
        {/* En-tête des axes X */}
        <Box sx={{ display: 'flex', ml: cellSize * 2 }}>
          {xAxis.values.map((xValue, idx) => (
            <Box
              key={`x-header-${idx}`}
              sx={{
                width: cellSize,
                height: cellSize,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '0.75rem',
                fontWeight: 'bold',
                transform: 'rotate(-45deg)',
                transformOrigin: 'left center'
              }}
            >
              {xValue}
            </Box>
          ))}
        </Box>

        {/* Lignes avec axe Y et cellules */}
        {yAxis.values.map((yValue, yIdx) => (
          <Box key={`row-${yIdx}`} sx={{ display: 'flex' }}>
            {/* Label axe Y */}
            <Box
              sx={{
                width: cellSize * 2,
                height: cellSize,
                display: 'flex',
                alignItems: 'center',
                paddingLeft: 2,
                fontSize: '0.875rem',
                fontWeight: 'medium',
                borderRight: `2px solid ${theme.palette.divider}`,
                backgroundColor: 'grey.50'
              }}
            >
              {yValue}
            </Box>

            {/* Cellules de données */}
            {xAxis.values.map((xValue, xIdx) => (
              <Box key={`cell-${yIdx}-${xIdx}`}>
                {renderCell(xValue, yValue)}
              </Box>
            ))}
          </Box>
        ))}
      </Box>

      {/* Légende */}
      {legendConfig?.show !== false && (
        <Box sx={{ mt: 3, display: 'flex', alignItems: 'center', gap: 2 }}>
          <Typography variant="caption" color="text.secondary">
            {legendConfig?.minLabel || 'Min'}: {minValue}
          </Typography>
          <Box sx={{ flex: 1, height: 20, background: `linear-gradient(90deg, ${getCellColor(0)}, ${getCellColor(1)})`, borderRadius: 1 }} />
          <Typography variant="caption" color="text.secondary">
            {legendConfig?.maxLabel || 'Max'}: {maxValue}
          </Typography>
        </Box>
      )}
    </Box>
  );
});

Heatmap.propTypes = {
  data: PropTypes.arrayOf(PropTypes.object).isRequired,
  xAxis: PropTypes.shape({
    key: PropTypes.string.isRequired,
    label: PropTypes.string,
    values: PropTypes.array.isRequired
  }).isRequired,
  yAxis: PropTypes.shape({
    key: PropTypes.string.isRequired,
    label: PropTypes.string,
    values: PropTypes.array.isRequired
  }).isRequired,
  valueKey: PropTypes.string.isRequired,
  colorScale: PropTypes.oneOf(['viridis', 'plasma', 'blues', 'reds', 'greens']),
  title: PropTypes.string,
  loading: PropTypes.bool,
  error: PropTypes.instanceOf(Error),
  cellSize: PropTypes.number,
  showTooltip: PropTypes.bool,
  tooltipFormatter: PropTypes.func,
  onClick: PropTypes.func,
  legendConfig: PropTypes.shape({
    show: PropTypes.bool,
    minLabel: PropTypes.string,
    maxLabel: PropTypes.string
  }),
  sx: PropTypes.object
};

Heatmap.defaultProps = {
  colorScale: 'viridis',
  cellSize: 40,
  showTooltip: true
};

Heatmap.displayName = 'Heatmap';
