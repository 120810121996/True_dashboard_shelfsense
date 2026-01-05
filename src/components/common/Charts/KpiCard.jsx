// components/charts/KpiCard.jsx
import React from 'react';
import PropTypes from 'prop-types';
import {
  Card,
  CardContent,
  Typography,
  Box,
  CircularProgress,
  Tooltip
} from '@mui/material';

/**
 * Composant réutilisable pour afficher une carte KPI
 * @param {Object} props - Propriétés du composant
 * @param {string|number} props.value - Valeur principale à afficher
 * @param {string} props.title - Titre de la carte
 * @param {string} [props.subtitle] - Sous-titre optionnel
 * @param {React.ReactNode} props.icon - Icône à afficher
 * @param {string} [props.color='primary'] - Couleur thématique (primary, secondary, success, etc.)
 * @param {boolean} [props.loading=false] - État de chargement
 * @param {string} [props.tooltip] - Texte du tooltip
 * @param {Function} [props.onClick] - Handler de clic
 * @param {Object} [props.sx] - Styles Material-UI additionnels
 */
export const KpiCard = React.memo(({
  value,
  title,
  subtitle,
  icon,
  color = 'primary',
  loading = false,
  tooltip,
  onClick,
  sx = {}
}) => {
  const cardContent = (
    <Card 
      sx={{ 
        height: '100%', 
        cursor: onClick ? 'pointer' : 'default',
        transition: 'all 0.3s ease',
        '&:hover': onClick ? {
          transform: 'translateY(-4px)',
          boxShadow: 6
        } : {},
        ...sx 
      }}
      onClick={onClick}
    >
      <CardContent>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
          <Box
            sx={{
              p: 1.5,
              borderRadius: 2,
              bgcolor: `${color}.light`,
              color: `${color}.contrastText`,
              mr: 2,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            {icon}
          </Box>
          <Box sx={{ flex: 1 }}>
            {loading ? (
              <CircularProgress size={24} />
            ) : (
              <>
                <Typography variant="h4" component="div" fontWeight="bold">
                  {value}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {title}
                </Typography>
                {subtitle && (
                  <Typography variant="caption" color="text.secondary" display="block">
                    {subtitle}
                  </Typography>
                )}
              </>
            )}
          </Box>
        </Box>
      </CardContent>
    </Card>
  );

  if (tooltip) {
    return (
      <Tooltip title={tooltip} arrow>
        {cardContent}
      </Tooltip>
    );
  }

  return cardContent;
});

KpiCard.propTypes = {
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
  title: PropTypes.string.isRequired,
  subtitle: PropTypes.string,
  icon: PropTypes.node.isRequired,
  color: PropTypes.oneOf(['primary', 'secondary', 'success', 'error', 'warning', 'info']),
  loading: PropTypes.bool,
  tooltip: PropTypes.string,
  onClick: PropTypes.func,
  sx: PropTypes.object
};

KpiCard.displayName = 'KpiCard';
