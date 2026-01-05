// components/charts/ZonePresenceHeatmapExact.jsx
import React from 'react';
import PropTypes from 'prop-types';
import {
  Box,
  Typography,
  Tooltip,
  useTheme,
  CircularProgress,
  Alert
} from '@mui/material';

export const ZonePresenceHeatmapExact = React.memo(({
  data = [],
  periods = [],
  zones = [],
  loading = false,
  error = null,
  cellSize = 40,
  showLegend = true,
  onCellClick
}) => {
  const theme = useTheme();

  // Fonction pour obtenir la couleur de la cellule
  const getCellColor = (intensity) => {
    switch (intensity) {
      case 0: return '#ffffff';
      case 1: return '#9be9a8';
      case 2: return '#40c463';
      case 3: return '#216e39';
      default: return '#ebedf0';
    }
  };

  // Fonction pour obtenir la bordure de la cellule
  const getCellBorder = (intensity) => {
    return intensity === 0 ? '2px solid #e1e4e8' : '2px solid transparent';
  };

  // Formater le label du mois en français
  const formatMonthLabel = (period) => {
    const [year, month] = period.split('-');
    const monthNames = {
      '01': 'Janvier', '02': 'Février', '03': 'Mars', '04': 'Avril', 
      '05': 'Mai', '06': 'Juin', '07': 'Juillet', '08': 'Août',
      '09': 'Septembre', '10': 'Octobre', '11': 'Novembre', '12': 'Décembre'
    };
    const monthName = monthNames[month] || month;
    return { monthName, year };
  };

  // États d'erreur
  if (error) {
    return (
      <Alert severity="error" sx={{ mb: 2 }}>
        Erreur lors du chargement du heatmap: {error.message}
      </Alert>
    );
  }

  // État de chargement
  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: 500 }}>
        <CircularProgress />
        <Typography sx={{ ml: 2 }}>Chargement du heatmap...</Typography>
      </Box>
    );
  }

  // État sans données
  if (!data || data.length === 0 || !periods || periods.length === 0 || !zones || zones.length === 0) {
    return (
      <Box sx={{ textAlign: 'center', py: 8 }}>
        <Typography color="text.secondary" gutterBottom>
          Aucune donnée de présence par zone disponible
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Vérifiez les filtres ou essayez une autre période
        </Typography>
      </Box>
    );
  }

  return (
    <Box>
      {/* Grille du heatmap - IDENTIQUE À TON CODE ORIGINAL */}
      <Box sx={{ overflow: 'auto', maxHeight: '600px' }}>
        {/* En-tête des périodes */}
        <Box sx={{ display: 'flex', minWidth: 'max-content', mb: 1 }}>
          <Box sx={{ width: 200, minWidth: 200 }} />
          
          {periods.map(period => {
            const { monthName, year } = formatMonthLabel(period);
            
            return (
              <Box
                key={period}
                sx={{
                  width: 80,
                  minWidth: 80,
                  height: 80,
                  display: 'flex',
                  alignItems: 'flex-start',
                  justifyContent: 'center',
                  fontSize: '14px',
                  fontWeight: 'bold',
                  color: 'text.secondary',
                  transform: 'rotate(-45deg)',
                  transformOrigin: 'left center',
                  whiteSpace: 'nowrap',
                  paddingTop: '60px',
                  lineHeight: '1.2',
                  textAlign: 'center',
                  borderBottom: `2px solid ${theme.palette.divider}`,
                  marginRight: 2,
                }}
              >
                {monthName}<br/>{year}
              </Box>
            );
          })}
        </Box>

        {/* Lignes de données */}
        {zones.map(zone => (
          <Box key={zone} sx={{ display: 'flex', minWidth: 'max-content' }}>
            {/* Nom de la zone */}
            <Box
              sx={{
                width: 200,
                minWidth: 200,
                height: 40,
                display: 'flex',
                alignItems: 'center',
                paddingLeft: 2,
                fontSize: '14px',
                fontWeight: 'bold',
                borderRight: `2px solid ${theme.palette.divider}`,
                backgroundColor: 'grey.50',
                borderBottom: `1px solid ${theme.palette.divider}`,
                marginRight: 3,
              }}
            >
              {zone}
            </Box>
            
            {/* Cellules de données */}
            {periods.map(period => {
              const cellData = data.find(
                item => item.period === period && item.zone_name === zone
              );
              const intensity = cellData?.presence_intensity || 0;
              
              return (
                <Tooltip
                  key={`${zone}-${period}`}
                  title={
                    cellData ? (
                      <Box sx={{ p: 1, maxWidth: 400, maxHeight: '500px', overflow: 'auto' }}>
                        <Typography variant="subtitle2" gutterBottom sx={{ fontWeight: 'bold' }}>
                          📊 {zone} - {period}
                        </Typography>
                        
                        <Typography variant="caption" display="block" sx={{ mb: 0.5 }}>
                          🏪 {cellData.stores_with_products}/{cellData.total_stores} magasins
                        </Typography>
                        
                        <Typography variant="caption" display="block" sx={{ mb: 0.5 }}>
                          📦 {cellData.products_present?.length || 0} produits détectés
                        </Typography>
                        
                        {cellData.stores_list?.length > 0 && (
                          <Box sx={{ mb: 1 }}>
                            <Typography variant="caption" display="block" sx={{ fontWeight: 'bold', mb: 0.5 }}>
                              🏬 Magasins ({cellData.stores_list.length}):
                            </Typography>
                            <Typography variant="caption" display="block" sx={{ fontStyle: 'italic' }}>
                              {cellData.stores_list.join(', ')}
                            </Typography>
                          </Box>
                        )}
                        
                        {cellData.products_present?.length > 0 && (
                          <Box>
                            <Typography variant="caption" display="block" sx={{ fontWeight: 'bold', mb: 0.5 }}>
                              🛒 Produits ({cellData.products_present.length}):
                            </Typography>
                            <Typography variant="caption" display="block" sx={{ 
                              fontStyle: 'italic',
                              maxHeight: '200px',
                              overflowY: 'auto',
                              paddingRight: '5px'
                            }}>
                              {cellData.products_present.join(', ')}
                            </Typography>
                          </Box>
                        )}
                      </Box>
                    ) : (
                      <Box sx={{ p: 1 }}>
                        <Typography variant="caption">
                          📅 {period}<br/>
                          🏪 {zone}<br/>
                          ❌ Aucun produit audité
                        </Typography>
                      </Box>
                    )
                  }
                  placement="top"
                  arrow
                >
                  <Box
                    sx={{
                      width: cellSize,
                      minWidth: cellSize,
                      height: cellSize,
                      backgroundColor: getCellColor(intensity),
                      border: getCellBorder(intensity),
                      borderRadius: 2,
                      cursor: 'pointer',
                      transition: 'all 0.3s ease',
                      '&:hover': {
                        transform: 'scale(1.2)',
                        zIndex: 2,
                        boxShadow: theme.shadows[4],
                      },
                      borderBottom: `1px solid ${theme.palette.divider}`,
                      marginRight: 5,
                    }}
                    onClick={() => onCellClick && onCellClick({ zone, period, cellData })}
                  />
                </Tooltip>
              );
            })}
          </Box>
        ))}
      </Box>

      {/* Légende - IDENTIQUE À TON CODE ORIGINAL */}
      {showLegend && (
        <Box sx={{ 
          mt: 3, 
          p: 3, 
          bgcolor: 'grey.50', 
          borderRadius: 2,
          border: `2px solid ${theme.palette.divider}`
        }}>
          <Typography variant="h6" gutterBottom color="text.primary">
            Légende du Heatmap :
          </Typography>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 4, mt: 2 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Box sx={{ width: 25, height: 25, bgcolor: '#216e39', borderRadius: 1 }} />
              <Typography variant="body2">
                <strong> Forte présence</strong> (&gt;66% des magasins)
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Box sx={{ width: 25, height: 25, bgcolor: '#40c463', borderRadius: 1 }} />
              <Typography variant="body2">
                <strong> Présence moyenne</strong> (33-66% des magasins)
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Box sx={{ width: 25, height: 25, bgcolor: '#9be9a8', borderRadius: 1 }} />
              <Typography variant="body2">
                <strong> Faible présence</strong> (&lt;33% des magasins)
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Box sx={{ 
                width: 25,
                height: 25,
                bgcolor: '#FFFFFF', 
                border: '2px solid #ddd',
                borderRadius: 1 
              }} />
              <Typography variant="body2">
                <strong>⚪ Aucune présence</strong> (0% des magasins)
              </Typography>
            </Box>
          </Box>
          
          <Typography variant="body1" color="text.secondary" sx={{ mt: 3, fontSize: '0.9rem' }}>
            <strong> Comment utiliser :</strong> Survolez les cases colorées pour voir les détails de présence par zone et période. 
            Le heatmap montre l'évolution mensuelle de la présence des produits dans chaque zone géographique.
          </Typography>
        </Box>
      )}
    </Box>
  );
});

ZonePresenceHeatmapExact.propTypes = {
  data: PropTypes.arrayOf(PropTypes.shape({
    period: PropTypes.string.isRequired,
    zone_name: PropTypes.string.isRequired,
    presence_intensity: PropTypes.number.isRequired,
    stores_with_products: PropTypes.number,
    total_stores: PropTypes.number,
    products_present: PropTypes.arrayOf(PropTypes.string),
    stores_list: PropTypes.arrayOf(PropTypes.string)
  })),
  periods: PropTypes.arrayOf(PropTypes.string),
  zones: PropTypes.arrayOf(PropTypes.string),
  loading: PropTypes.bool,
  error: PropTypes.instanceOf(Error),
  cellSize: PropTypes.number,
  showLegend: PropTypes.bool,
  onCellClick: PropTypes.func
};

ZonePresenceHeatmapExact.defaultProps = {
  cellSize: 40,
  showLegend: true
};

ZonePresenceHeatmapExact.displayName = 'ZonePresenceHeatmapExact';