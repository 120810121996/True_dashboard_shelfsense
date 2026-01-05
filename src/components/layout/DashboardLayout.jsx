// app/components/layout/DashboardLayout.jsx
import React, { useState } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Box,
  CssBaseline,
  IconButton,
  Tabs,
  Tab,
} from '@mui/material';
import {
  Menu as MenuIcon,
  Inventory as ProductIcon,
  Assessment as AuditIcon,
  Storage as DataIcon,
} from '@mui/icons-material';

const drawerWidth = 320;

const menuItems = [
  { text: 'Product', icon: <ProductIcon />, value: 'product' },
  { text: 'Audit', icon: <AuditIcon />, value: 'audit' },
  { text: 'Data', icon: <DataIcon />, value: 'data' },
];

export const DashboardLayout = ({ children, activeTab, onTabChange }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const handleTabChange = (event, newValue) => {
    onTabChange(newValue);
  };

  const drawer = (
    <div>
      <Toolbar>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 , marginTop: 3}}>
          <Box
            component="img"
            src="/ucb-logo.png"
            alt="UCB Logo"
            sx={{
              width: 60,
              height: 60,
              borderRadius: 8,
            }}
          />
          <Typography variant="h4" noWrap component="div" sx={{ fontWeight: 'bold' }}>
            ShelfSense
          </Typography>
        </Box>
      </Toolbar>
      
      {/* Filtres dans la sidebar */}
      <Box sx={{ p: 2 }}>
        <Typography 
          variant="h5" 
          gutterBottom 
          sx={{ 
            color: 'primary.main', 
            fontWeight: 'bold',
            mb: 3,
            textAlign: 'center'
          }}
        >
          Filtres
        </Typography>
        {/* Les filtres seront injectés ici via children */}
        {children.props.filters}
      </Box>
    </div>
  );

  return (
    <Box sx={{ display: 'flex' }}>
      <CssBaseline />
      
      {/* Header avec onglets horizontaux */}
      <AppBar
        position="fixed"
        sx={{
          width: { sm: `calc(100% - ${drawerWidth}px)` },
          ml: { sm: `${drawerWidth}px` },
          backgroundColor: 'primary.main',
          boxShadow: 2,
        }}
      >
        <Toolbar sx={{ 
          justifyContent: 'center', 
          minHeight: '80px !important',
          px: 3
        }}>
          <Tabs
            value={activeTab}
            onChange={handleTabChange}
            textColor="inherit"
            indicatorColor="secondary"
            sx={{
              '& .MuiTabs-flexContainer': {
                gap: 3,
              },
              '& .MuiTab-root': {
                color: 'rgba(255, 255, 255, 0.8)',
                fontWeight: 600,
                fontSize: '1.2rem',
                minWidth: 140,
                minHeight: 60,
                py: 1.5,
                px: 3,
                borderRadius: 2,
                transition: 'all 0.3s ease',
                '&:hover': {
                  backgroundColor: 'rgba(255, 255, 255, 0.1)',
                  color: 'white',
                },
                '&.Mui-selected': {
                  color: 'white',
                  fontWeight: 'bold',
                  backgroundColor: 'rgba(255, 255, 255, 0.15)',
                  transform: 'translateY(-2px)',
                  boxShadow: '0 4px 8px rgba(0,0,0,0.2)',
                },
              },
              '& .MuiTabs-indicator': {
                height: 4,
                borderRadius: 2,
              },
            }}
          >
            {menuItems.map((item) => (
              <Tab 
                key={item.value} 
                value={item.value} 
                label={item.text}
                icon={item.icon}
                iconPosition="start"
                sx={{
                  '& .MuiTab-iconWrapper': {
                    fontSize: '1.4rem',
                  }
                }}
              />
            ))}
          </Tabs>
        </Toolbar>
      </AppBar>
      
      {/* Sidebar avec filtres */}
      <Box
        component="nav"
        sx={{ width: { sm: drawerWidth }, flexShrink: { sm: 0 } }}
      >
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{ keepMounted: true }}
          sx={{
            display: { xs: 'block', sm: 'none' },
            '& .MuiDrawer-paper': { 
              boxSizing: 'border-box', 
              width: drawerWidth,
              backgroundColor: 'background.paper'
            },
          }}
        >
          {drawer}
        </Drawer>
        <Drawer
          variant="permanent"
          sx={{
            display: { xs: 'none', sm: 'block' },
            '& .MuiDrawer-paper': { 
              boxSizing: 'border-box', 
              width: drawerWidth,
              backgroundColor: 'background.paper',
              borderRight: '1px solid',
              borderColor: 'divider',
              boxShadow: 3,
            },
          }}
          open
        >
          {drawer}
        </Drawer>
      </Box>

      {/* Contenu principal */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 3,
          width: { sm: `calc(100% - ${drawerWidth}px)` },
          backgroundColor: 'grey.50',
          minHeight: '100vh'
        }}
      >
        <Toolbar sx={{ minHeight: '80px !important' }} />
        {/* Contenu spécifique à l'onglet (sans les filtres) */}
        {React.cloneElement(children, { filters: null })}
      </Box>
    </Box>
  );
};