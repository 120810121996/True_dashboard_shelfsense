// app/components/common/Filters/AdvancedFilters.jsx
import React from 'react';
import {
  Box,
  Paper,
  Typography,
  Grid,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from '@mui/material';
import { DateRangeFilter } from './DateRangeFilter';

export const AdvancedFilters = ({ 
  filters, 
  onFiltersChange, 
  onApply,
  availableZones = [],
  availableStores = [], 
  availableProducts = [],
  availableUsers = [],
  filterConfig = {
    showDateRange: true,
    showZone: true,
    showStore: true,
    showProduct: true,
    showUser: false
  }
}) => {
  const handleFilterChange = (key, value) => {
    onFiltersChange(prev => ({
      ...prev,
      [key]: value
    }));
  };

  return (
    <Paper sx={{ 
      p: 3, 
      mb: 3,
      backgroundColor: 'background.paper',
      border: '2px solid',
      borderColor: 'primary.light',
      borderRadius: 3,
      boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
    }}>
      <Typography 
        variant="h6" 
        gutterBottom 
        sx={{ 
          color: 'primary.main',
          fontWeight: 'bold',
          mb: 3
        }}
      >
        
      </Typography>
      
      <Grid container spacing={2} direction="column">
        {/* Date Range - Ligne 1 et 2 (SÉPARÉES) */}
        {filterConfig.showDateRange && (
          <>
            {/* Date de début - Ligne 1 */}
            <Grid item xs={12}>
              <Box sx={{ 
                backgroundColor: 'grey.50', 
                p: 2, 
                borderRadius: 2,
                border: '1px solid',
                borderColor: 'divider'
              }}>
                <Typography 
                  variant="subtitle1" 
                  sx={{ 
                    mb: 2, 
                    color: 'text.primary',
                    fontWeight: '600'
                  }}
                >
                  📅 Date de début
                </Typography>
                <DateRangeFilter
                  startDate={filters.startDate}
                  endDate={filters.endDate}
                  onStartDateChange={(date) => handleFilterChange('startDate', date)}
                  onEndDateChange={(date) => handleFilterChange('endDate', date)}
                  showStartOnly
                />
              </Box>
            </Grid>

            {/* Date de fin - Ligne 2 */}
            <Grid item xs={12}>
              <Box sx={{ 
                backgroundColor: 'grey.50', 
                p: 2, 
                borderRadius: 2,
                border: '1px solid',
                borderColor: 'divider'
              }}>
                <Typography 
                  variant="subtitle1" 
                  sx={{ 
                    mb: 2, 
                    color: 'text.primary',
                    fontWeight: '600'
                  }}
                >
                  📅 Date de fin
                </Typography>
                <DateRangeFilter
                  startDate={filters.startDate}
                  endDate={filters.endDate}
                  onStartDateChange={(date) => handleFilterChange('startDate', date)}
                  onEndDateChange={(date) => handleFilterChange('endDate', date)}
                  showEndOnly
                />
              </Box>
            </Grid>
          </>
        )}

        {/* Zone Select - Ligne 3 */}
        {filterConfig.showZone && (
          <Grid item xs={12}>
            <Box sx={{ 
              backgroundColor: 'grey.50', 
              p: 2, 
              borderRadius: 2,
              border: '1px solid',
              borderColor: 'divider'
            }}>
              <Typography 
                variant="subtitle1" 
                sx={{ 
                  mb: 2, 
                  color: 'text.primary',
                  fontWeight: '600'
                }}
              >
                🗺️ Zone
              </Typography>
              <FormControl fullWidth size="medium">
                <InputLabel>Zone</InputLabel>
                <Select
                  value={filters.zone_ids || ''}
                  label="Zone"
                  onChange={(e) => handleFilterChange('zone_ids', e.target.value || null)}
                  sx={{
                    backgroundColor: 'white',
                    '& .MuiSelect-select': {
                      py: 1.5
                    }
                  }}
                >
                  <MenuItem value="">Toutes les zones</MenuItem>
                  {availableZones.map(zone => (
                    <MenuItem key={zone.id} value={zone.id}>
                      {zone.name}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Box>
          </Grid>
        )}

        {/* Store Select - Ligne 4 */}
        {filterConfig.showStore && (
          <Grid item xs={12}>
            <Box sx={{ 
              backgroundColor: 'grey.50', 
              p: 2, 
              borderRadius: 2,
              border: '1px solid',
              borderColor: 'divider'
            }}>
              <Typography 
                variant="subtitle1" 
                sx={{ 
                  mb: 2, 
                  color: 'text.primary',
                  fontWeight: '600'
                }}
              >
                🏪 Magasin
              </Typography>
              <FormControl fullWidth size="medium">
                <InputLabel>Magasin</InputLabel>
                <Select
                  value={filters.store_ids || ''}
                  label="Magasin"
                  onChange={(e) => handleFilterChange('store_ids', e.target.value || null)}
                  sx={{
                    backgroundColor: 'white',
                    '& .MuiSelect-select': {
                      py: 1.5
                    }
                  }}
                >
                  <MenuItem value="">Tous les magasins</MenuItem>
                  {availableStores.map(store => (
                    <MenuItem key={store.id} value={store.id}>
                      {store.name}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Box>
          </Grid>
        )}

        {/* Product Select - Ligne 5 */}
        {filterConfig.showProduct && (
          <Grid item xs={12}>
            <Box sx={{ 
              backgroundColor: 'grey.50', 
              p: 2, 
              borderRadius: 2,
              border: '1px solid',
              borderColor: 'divider'
            }}>
              <Typography 
                variant="subtitle1" 
                sx={{ 
                  mb: 2, 
                  color: 'text.primary',
                  fontWeight: '600'
                }}
              >
                📦 Produit
              </Typography>
              <FormControl fullWidth size="medium">
                <InputLabel>Produit</InputLabel>
                <Select
                  value={filters.product_ids || ''}
                  label="Produit"
                  onChange={(e) => handleFilterChange('product_ids', e.target.value || null)}
                  sx={{
                    backgroundColor: 'white',
                    '& .MuiSelect-select': {
                      py: 1.5
                    }
                  }}
                >
                  <MenuItem value="">Tous les produits</MenuItem>
                  {availableProducts.map(product => (
                    <MenuItem key={product.id} value={product.id}>
                      {product.name}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Box>
          </Grid>
        )}

        {/* User Select - Ligne 6 */}
        {filterConfig.showUser && (
          <Grid item xs={12}>
            <Box sx={{ 
              backgroundColor: 'grey.50', 
              p: 2, 
              borderRadius: 2,
              border: '1px solid',
              borderColor: 'divider'
            }}>
              <Typography 
                variant="subtitle1" 
                sx={{ 
                  mb: 2, 
                  color: 'text.primary',
                  fontWeight: '600'
                }}
              >
                👤 Utilisateur
              </Typography>
              <FormControl fullWidth size="medium">
                <InputLabel>Utilisateur</InputLabel>
                <Select
                  value={filters.user_ids || ''}
                  label="Utilisateur"
                  onChange={(e) => handleFilterChange('user_ids', e.target.value || null)}
                  sx={{
                    backgroundColor: 'white',
                    '& .MuiSelect-select': {
                      py: 1.5
                    }
                  }}
                >
                  <MenuItem value="">Tous les utilisateurs</MenuItem>
                  {availableUsers.map(user => (
                    <MenuItem key={user.id} value={user.id}>
                      {user.full_name}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Box>
          </Grid>
        )}

        {/* Apply Button - Ligne 7 */}
        <Grid item xs={12}>
          <Box sx={{ 
            display: 'flex', 
            justifyContent: 'center',
            pt: 2
          }}>
           
          </Box>
        </Grid>
      </Grid>
    </Paper>
  );
};