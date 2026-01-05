import React, { useState } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Tooltip,
  useTheme,
} from '@mui/material';

const ZonePresenceHeatmap = ({ data, periods, zones }) => {
  const theme = useTheme();
  const [tooltip, setTooltip] = useState(null);

  if (!data || data.length === 0) {
    return (
      <Box sx={{ textAlign: 'center', py: 4 }}>
        <Typography color="text.secondary">
          Aucune donnée de présence disponible
        </Typography>
      </Box>
    );
  }

  // Créer une map pour accéder rapidement aux données
  const dataMap = {};
  data.forEach(item => {
    const key = `${item.period}-${item.zone_name}`;
    dataMap[key] = item;
  });

  const handleCellHover = (period, zone, event) => {
    const key = `${period}-${zone}`;
    const cellData = dataMap[key];
    
    if (cellData) {
      setTooltip({
        data: cellData,
        position: { x: event.clientX, y: event.clientY }
      });
    }
  };

  const handleCellLeave = () => {
    setTooltip(null);
  };

  // Couleurs pour les différentes intensités
  const getCellColor = (intensity) => {
    switch (intensity) {
      case 0: return '#ffffff'; // Blanc - aucune présence
      case 1: return '#9be9a8'; // Vert très clair
      case 2: return '#40c463'; // Vert moyen
      case 3: return '#216e39'; // Vert foncé
      default: return '#ebedf0';
    }
  };

  const getCellBorder = (intensity) => {
    return intensity === 0 ? '1px solid #e1e4e8' : '1px solid transparent';
  };

  return (
    <Box>
      {/* Légende */}
      <Box sx={{ display: 'flex', justifyContent: 'center', mb: 3, gap: 3 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Box sx={{ width: 16, height: 16, bgcolor: '#216e39', borderRadius: 1 }} />
          <Typography variant="caption">Forte présence</Typography>
        </Box>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Box sx={{ width: 16, height: 16, bgcolor: '#40c463', borderRadius: 1 }} />
          <Typography variant="caption">Présence moyenne</Typography>
        </Box>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Box sx={{ width: 16, height: 16, bgcolor: '#9be9a8', borderRadius: 1 }} />
          <Typography variant="caption">Faible présence</Typography>
        </Box>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Box sx={{ 
            width: 16, 
            height: 16, 
            bgcolor: '#ffffff', 
            border: '1px solid #e1e4e8',
            borderRadius: 1 
          }} />
          <Typography variant="caption">Aucune présence</Typography>
        </Box>
      </Box>

      {/* Grille du heatmap */}
      <Box sx={{ overflow: 'auto' }}>
        <Box sx={{ display: 'flex', minWidth: 'max-content' }}>
          {/* En-tête vide pour l'angle */}
          <Box sx={{ width: 120, minWidth: 120 }} />
          
          {/* En-têtes des périodes (mois) */}
          {periods.map(period => (
            <Box
              key={period}
              sx={{
                width: 30,
                minWidth: 30,
                height: 30,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '10px',
                fontWeight: 'bold',
                color: 'text.secondary',
              }}
            >
              {period.split('-')[1]} {/* Afficher seulement le mois */}
            </Box>
          ))}
        </Box>

        {/* Lignes de données */}
        {zones.map(zone => (
          <Box key={zone} sx={{ display: 'flex', minWidth: 'max-content' }}>
            {/* Nom de la zone */}
            <Box
              sx={{
                width: 120,
                minWidth: 120,
                height: 30,
                display: 'flex',
                alignItems: 'center',
                paddingLeft: 1,
                fontSize: '12px',
                fontWeight: 'medium',
                borderRight: `1px solid ${theme.palette.divider}`,
                backgroundColor: 'grey.50',
              }}
            >
              {zone}
            </Box>
            
            {/* Cellules de données */}
            {periods.map(period => {
              const key = `${period}-${zone}`;
              const cellData = dataMap[key];
              const intensity = cellData?.presence_intensity || 0;
              
              return (
                <Tooltip
                  key={key}
                  title={
                    cellData ? (
                      <Box>
                        <Typography variant="subtitle2" gutterBottom>
                          📊 {zone} - {period}
                        </Typography>
                        <Typography variant="caption" display="block">
                          🏪 {cellData.stores_with_products}/{cellData.total_stores} magasins
                        </Typography>
                        <Typography variant="caption" display="block">
                          📦 {cellData.products_present.length} produits
                        </Typography>
                        {cellData.stores_list.length > 0 && (
                          <Typography variant="caption" display="block">
                            🏬 Magasins: {cellData.stores_list.slice(0, 3).join(', ')}
                            {cellData.stores_list.length > 3 && '...'}
                          </Typography>
                        )}
                      </Box>
                    ) : (
                      <Typography variant="caption">
                        📅 {period}<br/>
                        🏪 {zone}<br/>
                        ❌ Aucun produit audité
                      </Typography>
                    )
                  }
                  placement="top"
                  arrow
                >
                  <Box
                    sx={{
                      width: 30,
                      minWidth: 30,
                      height: 30,
                      backgroundColor: getCellColor(intensity),
                      border: getCellBorder(intensity),
                      borderRadius: 1,
                      cursor: 'pointer',
                      transition: 'all 0.2s ease',
                      '&:hover': {
                        transform: 'scale(1.1)',
                        zIndex: 1,
                        boxShadow: theme.shadows[2],
                      },
                    }}
                  />
                </Tooltip>
              );
            })}
          </Box>
        ))}
      </Box>

      {/* Instructions */}
      <Box sx={{ mt: 2, p: 2, bgcolor: 'grey.50', borderRadius: 1 }}>
        <Typography variant="body2" color="text.secondary">
          <strong>💡 Comment utiliser :</strong> Survolez les cases colorées pour voir les détails de présence. 
          L'intensité de la couleur indique le pourcentage de magasins dans la zone ayant au moins un produit audité.
        </Typography>
      </Box>
    </Box>
  );
};

export default ZonePresenceHeatmap;