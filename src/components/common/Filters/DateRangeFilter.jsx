// app/components/common/Filters/DateRangeFilter.jsx
import React from 'react';
import { Box, TextField } from '@mui/material';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';

export const DateRangeFilter = ({ 
  startDate, 
  endDate, 
  onStartDateChange, 
  onEndDateChange,
  showStartOnly = false,
  showEndOnly = false,
  compact = false
}) => {
  return (
    <LocalizationProvider dateAdapter={AdapterDateFns}>
      <Box sx={{ 
        width: '100%',
      }}>
        {/* Afficher seulement Date de début */}
        {showStartOnly && (
          <DatePicker
            label="Date de début"
            value={startDate}
            onChange={onStartDateChange}
            renderInput={(params) => (
              <TextField 
                {...params} 
                size="medium" 
                fullWidth
                sx={{ 
                  '& .MuiInputBase-root': {
                    height: '50px',
                    fontSize: '0.95rem'
                  },
                  '& .MuiInputLabel-root': {
                    fontSize: '0.95rem'
                  }
                }}
              />
            )}
          />
        )}

        {/* Afficher seulement Date de fin */}
        {showEndOnly && (
          <DatePicker
            label="Date de fin"
            value={endDate}
            onChange={onEndDateChange}
            renderInput={(params) => (
              <TextField 
                {...params} 
                size="medium" 
                fullWidth
                sx={{ 
                  '& .MuiInputBase-root': {
                    height: '50px',
                    fontSize: '0.95rem'
                  },
                  '& .MuiInputLabel-root': {
                    fontSize: '0.95rem'
                  }
                }}
              />
            )}
          />
        )}

        {/* Mode compact (affichage original côte à côte) */}
        {!showStartOnly && !showEndOnly && (
          <Box sx={{ 
            display: 'flex', 
            gap: 2, 
            alignItems: 'flex-start',
            width: '100%',
          }}>
            <DatePicker
              label="Date de début"
              value={startDate}
              onChange={onStartDateChange}
              renderInput={(params) => (
                <TextField 
                  {...params} 
                  size="medium" 
                  fullWidth
                  sx={{ 
                    '& .MuiInputBase-root': {
                      height: '50px',
                      fontSize: '0.95rem'
                    },
                    '& .MuiInputLabel-root': {
                      fontSize: '0.95rem'
                    }
                  }}
                />
              )}
            />
            <DatePicker
              label="Date de fin"
              value={endDate}
              onChange={onEndDateChange}
              renderInput={(params) => (
                <TextField 
                  {...params} 
                  size="medium" 
                  fullWidth
                  sx={{ 
                    '& .MuiInputBase-root': {
                      height: '50px',
                      fontSize: '0.95rem'
                    },
                    '& .MuiInputLabel-root': {
                      fontSize: '0.95rem'
                    }
                  }}
                />
              )}
            />
          </Box>
        )}
      </Box>
    </LocalizationProvider>
  );
};