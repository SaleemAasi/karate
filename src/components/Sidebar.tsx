'use client';

import { useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import Image from 'next/image';
import {
  Drawer,
  Box,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Divider,
  IconButton,
  Collapse,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';

// Material Icons
import {
  Dashboard as DashboardIcon,
  Inventory2 as InventoryIcon,
  LocalMall as SalesIcon,
  ShoppingCart as PurchaseIcon,
  Receipt as LedgerIcon,
  PointOfSale as CashIcon,
  Person as RoleIcon,
  People as UsersIcon,
  AccountBalanceWallet as CustomerLedgerIcon,
  Store as SupplierLedgerIcon,
  Business as VendorLedgerIcon,
  ExpandLess,
  ExpandMore,
} from '@mui/icons-material';

interface SidebarProps {
  role: string | null;
}

interface MenuItem {
  label: string;
  path?: string;
  icon?: JSX.Element;
  children?: MenuItem[];
}

export default function Sidebar({ role }: SidebarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({});

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const handleToggleSection = (label: string) => {
    setOpenSections((prev) => ({ ...prev, [label]: !prev[label] }));
  };

  const menuItems: MenuItem[] = [
    { label: 'Dashboard', path: '/', icon: <DashboardIcon fontSize="small" /> },
    { label: 'Inventory', path: '/inventory', icon: <InventoryIcon fontSize="small" /> },
    { label: 'Sales', path: '/sales', icon: <SalesIcon fontSize="small" /> },
    { label: 'Purchases', path: '/purchases', icon: <PurchaseIcon fontSize="small" /> },
    {
      label: 'Ledgers',
      icon: <LedgerIcon fontSize="small" />,
      children: [
        { label: 'Customer Ledger', path: '/ledgers/customers', icon: <CustomerLedgerIcon fontSize="small" /> },
        { label: 'Supplier Ledger', path: '/ledgers/suppliers', icon: <SupplierLedgerIcon fontSize="small" /> },
        { label: 'Vendor Ledger', path: '/ledgers/vendors', icon: <VendorLedgerIcon fontSize="small" /> },
      ],
    },
    { label: 'Petty Cash', path: '/petty-cash', icon: <CashIcon fontSize="small" /> },
    {
      label: 'Users',
      icon: <UsersIcon fontSize="small" />,
      children: [
        { label: 'Owner', path: '/owner', icon: <RoleIcon fontSize="small" /> },
        { label: 'Manager', path: '/manager', icon: <RoleIcon fontSize="small" /> },
        { label: 'Cashier', path: '/cashier', icon: <RoleIcon fontSize="small" /> },
        { label: 'Employees', path: '/employees', icon: <RoleIcon fontSize="small" /> },
      ],
    },
  ];

  const renderMenu = (items: MenuItem[]) =>
    items.map((item) => {
      const hasChildren = !!item.children?.length;
      const isActive = item.path && pathname === item.path;
      const isOpen = openSections[item.label] || false;

      return (
        <Box key={item.label} sx={{ mb: 0.25 }}>
          <ListItem disablePadding sx={{ display: 'block' }}>
            <ListItemButton
              onClick={() =>
                hasChildren
                  ? handleToggleSection(item.label)
                  : item.path && router.push(item.path)
              }
              disabled={!item.path && !hasChildren}
              sx={{
                justifyContent: 'flex-start',
                px: 2,
                py: 0.9,
                mx: 1,
                bgcolor: isActive ? 'primary.main' : 'transparent',
                color: isActive ? '#fff' : 'text.primary',
                borderRadius: 1.5,
                minHeight: '38px',
                '&:hover': {
                  bgcolor: isActive ? 'primary.main' : 'action.hover',
                  color: isActive ? '#fff' : 'inherit',
                },
              }}
            >
              {item.icon && (
                <ListItemIcon
                  sx={{
                    minWidth: 28,
                    mr: 1,
                    justifyContent: 'center',
                    color: 'inherit',
                  }}
                >
                  {item.icon}
                </ListItemIcon>
              )}
              <ListItemText
                primary={item.label}
                primaryTypographyProps={{
                  fontSize: hasChildren ? 13 : 14,
                  fontWeight: isActive ? 'bold' : 'medium',
                  lineHeight: 1.3,
                  textAlign: 'left',
                }}
              />
              {hasChildren && (isOpen ? <ExpandLess /> : <ExpandMore />)}
            </ListItemButton>
          </ListItem>

          {hasChildren && (
            <Collapse in={isOpen} timeout="auto" unmountOnExit>
              {item.children!.map((child) => {
                const isActiveChild = child.path && pathname === child.path;
                return (
                  <ListItemButton
                    key={child.label}
                    onClick={() => child.path && router.push(child.path)}
                    disabled={!child.path}
                    sx={{
                      px: 4,
                      py: 0.6,
                      justifyContent: 'flex-start',
                      minHeight: '30px',
                      bgcolor: isActiveChild ? 'primary.main' : 'transparent',
                      color: isActiveChild ? '#fff' : 'text.primary',
                      borderRadius: 1,
                      mx: 1,
                      '&:hover': {
                        bgcolor: isActiveChild ? 'primary.main' : 'action.hover',
                        color: isActiveChild ? '#fff' : 'inherit',
                      },
                    }}
                  >
                    {child.icon && (
                      <ListItemIcon
                        sx={{
                          minWidth: 24,
                          mr: 1,
                          justifyContent: 'center',
                          color: isActiveChild ? '#fff' : 'text.secondary',
                        }}
                      >
                        {child.icon}
                      </ListItemIcon>
                    )}
                    <ListItemText
                      primary={child.label}
                      primaryTypographyProps={{
                        fontSize: 12.5,
                        lineHeight: 1.2,
                        textAlign: 'left',
                        fontWeight: isActiveChild ? 'bold' : 'normal',
                      }}
                    />
                  </ListItemButton>
                );
              })}
            </Collapse>
          )}
        </Box>
      );
    });

  const drawerContent = (
    <>
      {/* Logo Section */}
      <Box sx={{ display: 'flex', justifyContent: 'center', py: 2 }}>
        <Image src="/logo.svg" alt="Logo" width={170} height={55} />
      </Box>

      <Divider />

      {/* Menu Items */}
      <List sx={{ pt: 1 }}>{renderMenu(menuItems)}</List>
    </>
  );

  return (
    <>
      {/* Mobile Menu Button */}
      {!mobileOpen && (
        <Box
          sx={{
            position: 'fixed',
            top: 8,
            left: 8,
            zIndex: (theme) => theme.zIndex.drawer + 1,
            display: { xs: 'block', md: 'none' },
          }}
        >
          <IconButton
            color="primary"
            aria-label="open drawer"
            edge="start"
            onClick={handleDrawerToggle}
          >
            <MenuIcon />
          </IconButton>
        </Box>
      )}

      {/* Mobile Drawer */}
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{ keepMounted: true }}
        sx={{
          display: { xs: 'block', md: 'none' },
          '& .MuiDrawer-paper': {
            width: 260,
            boxSizing: 'border-box',
            height: '100vh',
          },
        }}
      >
        <Box sx={{ display: 'flex', justifyContent: 'flex-end', p: 1 }}>
          <IconButton onClick={handleDrawerToggle} color="primary">
            <CloseIcon />
          </IconButton>
        </Box>
        {drawerContent}
      </Drawer>

      {/* Desktop Drawer */}
      <Drawer
        variant="permanent"
        open
        sx={{
          display: { xs: 'none', md: 'block' },
          '& .MuiDrawer-paper': {
            width: 260,
            boxSizing: 'border-box',
            height: '100vh',
          },
        }}
      >
        {drawerContent}
      </Drawer>
    </>
  );
}
