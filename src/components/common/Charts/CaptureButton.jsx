// components/common/Capture/CaptureButton.jsx
import React, { useRef, useState } from 'react';
import {
  Button,
  Menu,
  MenuItem,
  IconButton,
  Box,
  CircularProgress,
  Alert,
  Snackbar,
  Tooltip,
} from '@mui/material';
import {
  CameraAlt as CameraIcon,
  Download as DownloadIcon,
  Image as ImageIcon,
  Photo as PhotoIcon,
  SvgIconComponent,
} from '@mui/icons-material';

// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore: 'dom-to-image-more' has no type declarations
import domtoimage from 'dom-to-image-more';

/**
 * Composant de capture d'écran pour exporter n'importe quel élément DOM en image
 * 
 * @param {Object} props
 * @param {React.RefObject} props.targetRef - Référence à l'élément DOM à capturer
 * @param {string} props.fileName - Nom du fichier de sortie (sans extension)
 * @param {string} props.buttonLabel - Label du bouton (optionnel)
 * @param {'small'|'medium'|'large'} props.size - Taille du bouton
 * @param {'contained'|'outlined'|'text'} props.variant - Variant Material-UI
 * @param {boolean} props.showIcon - Afficher l'icône caméra
 * @param {Object} props.sx - Styles Material-UI additionnels
 */
const CaptureButton = ({
  targetRef,
  fileName = 'shelfsense_capture',
  buttonLabel = 'Exporter',
  size = 'medium',
  variant = 'contained',
  showIcon = true,
  sx = {},
}) => {
  const [loading, setLoading] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: '',
    severity: 'success',
  });

  // Configuration des formats avec icônes et labels
  const formats = [
    { 
      id: 'png', 
      label: 'PNG (Haute qualité)', 
      icon: <ImageIcon fontSize="small" />,
      quality: 1.0,
      bgColor: '#ffffff'
    },
    { 
      id: 'jpeg', 
      label: 'JPEG (Compressé)', 
      icon: <PhotoIcon fontSize="small" />,
      quality: 0.95,
      bgColor: '#ffffff'
    },
    { 
      id: 'svg', 
      label: 'SVG (Vectoriel)', 
      icon: <SvgIconComponent fontSize="small" />,
      quality: 1.0,
      bgColor: '#ffffff'
    }
  ];

  const handleMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleCapture = async (format) => {
    const node = targetRef.current;
    
    if (!node) {
      showSnackbar('Erreur: Aucun élément à capturer', 'error');
      return;
    }

    setLoading(true);
    handleMenuClose();

    try {
      let dataUrl;
      const config = formats.find(f => f.id === format);
      
      // Options de configuration pour améliorer la qualité
      const options = {
        quality: config.quality,
        bgcolor: config.bgColor,
        style: {
          transform: 'scale(1)', // Éviter les problèmes de scaling
          transformOrigin: 'top left',
        },
        width: node.clientWidth,
        height: node.clientHeight,
        filter: (node) => {
          // Filtrer les éléments cachés
          return node.style?.display !== 'none' && 
                 node.style?.visibility !== 'hidden' &&
                 node.style?.opacity !== '0';
        }
      };

      switch (format) {
        case 'png':
          dataUrl = await domtoimage.toPng(node, options);
          break;
        case 'jpeg':
          dataUrl = await domtoimage.toJpeg(node, options);
          break;
        case 'svg':
          dataUrl = await domtoimage.toSvg(node, options);
          break;
        default:
          throw new Error(`Format non supporté: ${format}`);
      }

      // Créer et déclencher le téléchargement
      const link = document.createElement('a');
      link.href = dataUrl;
      link.download = `${fileName}_${new Date().toISOString().split('T')[0]}.${format}`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      showSnackbar(`Capture ${format.toUpperCase()} réussie !`, 'success');
      
    } catch (error) {
      console.error('❌ Erreur lors de la capture:', error);
      showSnackbar(`Erreur: ${error.message}`, 'error');
    } finally {
      setLoading(false);
    }
  };

  const showSnackbar = (message, severity = 'success') => {
    setSnackbar({ open: true, message, severity });
  };

  const handleSnackbarClose = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  // Rendu du bouton principal selon la taille
  const renderButton = () => {
    const commonProps = {
      onClick: handleMenuOpen,
      disabled: loading,
      startIcon: showIcon && !loading ? <CameraIcon /> : null,
      size,
      variant,
      sx: {
        backgroundColor: variant === 'contained' ? '#1976d2' : undefined,
        '&:hover': {
          backgroundColor: variant === 'contained' ? '#1565c0' : undefined,
        },
        ...sx,
      },
    };

    if (loading) {
      return (
        <Button
          {...commonProps}
          startIcon={<CircularProgress size={20} />}
        >
          Capture en cours...
        </Button>
      );
    }

    return (
      <Tooltip title="Exporter cette section en image">
        <Button {...commonProps}>
          {buttonLabel}
        </Button>
      </Tooltip>
    );
  };

  return (
    <>
      {renderButton()}

      {/* Menu déroulant des formats */}
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleMenuClose}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'right',
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'right',
        }}
      >
        {formats.map((format) => (
          <MenuItem
            key={format.id}
            onClick={() => handleCapture(format.id)}
            sx={{
              py: 1.5,
              px: 2,
              minWidth: 200,
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
              {format.icon}
              <Box>
                <Typography variant="body1" fontWeight="medium">
                  {format.label}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  .{format.id}
                </Typography>
              </Box>
            </Box>
          </MenuItem>
        ))}
      </Menu>

      {/* Snackbar de feedback */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={handleSnackbarClose}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert 
          onClose={handleSnackbarClose} 
          severity={snackbar.severity}
          sx={{ width: '100%' }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </>
  );
};

// Version IconButton (compacte)
export const CaptureIconButton = ({
  targetRef,
  fileName = 'shelfsense_capture',
  size = 'medium',
  sx = {},
}) => {
  const [anchorEl, setAnchorEl] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleCapture = async (format) => {
    // Implémentation similaire à ci-dessus...
  };

  return (
    <>
      <Tooltip title="Exporter en image">
        <IconButton
          onClick={handleMenuOpen}
          disabled={loading}
          size={size}
          sx={sx}
        >
          {loading ? (
            <CircularProgress size={24} />
          ) : (
            <CameraIcon />
          )}
        </IconButton>
      </Tooltip>

      {/* Menu des formats (identique) */}
    </>
  );
};

export default CaptureButton;