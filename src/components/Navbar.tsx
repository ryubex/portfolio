import * as React from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import Menu from '@mui/material/Menu';
import MenuIcon from '@mui/icons-material/Menu';
import Container from '@mui/material/Container';
import Avatar from '@mui/material/Avatar';
import Button from '@mui/material/Button';
import Tooltip from '@mui/material/Tooltip';
import MenuItem from '@mui/material/MenuItem';
import Logo from '../logo/Logo';
import AvailabilityBadge from './AvailabilityBadge';

import { NavLink } from "react-router-dom"

const pages = [
    { name: 'Home', path: '/', end: true },
    { name: 'About', path: '/about' },
    { name: 'Projects', path: '/projects' },
    { name: 'Contact', path: '/contact' }, 
]
const settings = ['Profile', 'Account', 'Dashboard', 'Logout'];

function ResponsiveAppBar() {
  const [anchorElNav, setAnchorElNav] = React.useState<null | HTMLElement>(null);
  const [anchorElUser, setAnchorElUser] = React.useState<null | HTMLElement>(null);

  const handleOpenNavMenu = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorElNav(event.currentTarget);
  };
  const handleOpenUserMenu = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorElUser(event.currentTarget);
  };

  const handleCloseNavMenu = () => {
    setAnchorElNav(null);
  };

  const handleCloseUserMenu = () => {
    setAnchorElUser(null);
  };

  return (
    <AppBar 
        position="sticky"
        sx={{
            backgroundColor: '#FBF9FD',
            boxShadow: '0 2px 8px rgba(27, 27, 30, 0.04)',
            borderBottom: '1px solid rgba(27, 27, 30, 0.06)',
            zIndex: (theme) => theme.zIndex.appBar
        }}
    >
        <Container 
            maxWidth= {false}
            sx={{
                backgroundcolor: '#FAF9FD',
                px: { xs: 2, sm: 3, md: 3 }
            }}>
            <Toolbar 
                disableGutters
                sx={{
                    position: 'relative',
                    justifyContent: 'space-between',
                    height: '80px',
                    minHeight: '80px !important',
                }}
            >

                <Box
                    sx={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px'
                    }}
                >

                    <Logo size={36} />

                    <Typography
                        variant="h6"
                        noWrap
                        component="a"
                        href="#app-bar-with-responsive-menu"
                        sx={{
                        mr: 2,
                        display: { xs: 'none', md: 'flex' },
                        fontFamily: 'var(--font-heading)',
                        fontWeight: 700,
                        letterSpacing: '.02rem',
                        color: 'black',
                        textDecoration: 'none',
                        }}
                    >
                        Christopher John Let
                    </Typography>

                    <AvailabilityBadge />
                </Box>
                

                <Box sx={{ display: { xs: 'flex', md: 'none' } }}>
                    <IconButton
                    size="large"
                    aria-label="account of current user"
                    aria-controls="menu-appbar"
                    aria-haspopup="true"
                    onClick={handleOpenNavMenu}
                    color="inherit"
                    >
                    <MenuIcon />
                    </IconButton>
                    <Menu
                    id="menu-appbar"
                    anchorEl={anchorElNav}
                    anchorOrigin={{
                        vertical: 'bottom',
                        horizontal: 'left',
                    }}
                    keepMounted
                    transformOrigin={{
                        vertical: 'top',
                        horizontal: 'left',
                    }}
                    open={Boolean(anchorElNav)}
                    onClose={handleCloseNavMenu}
                    sx={{ display: { xs: 'block', md: 'none' } }}
                    >
                    {pages.map((page) => (
                        <MenuItem
                            key= {page.name}
                            onClick= {handleCloseNavMenu}
                            component= {NavLink}
                            to= {page.path}
                            end= {page.end}
                        >
                            <Typography sx={{ textAlign: 'center' }}>
                                {page.name}
                            </Typography>
                        </MenuItem>
                    ))}
                    </Menu>
                </Box>
                
                <Box 
                    sx={{ 
                        display: { xs: 'none', md: 'flex' },
                        position: 'absolute',
                        left: '50%',
                        transform: 'translateX(-50%)' 
                    }}
                >
                    {pages.map((page) => (
                        <Button
                            key= {page.name}
                            component= {NavLink}
                            to= {page.path}
                            end= {page.end}
                            sx={{
                                my: 2,
                                color: 'black',
                                fontFamily: 'var(--font-body)',
                                display: 'block',
                                '&.active': {
                                    color: '#7C4DFF',
                                    fontWeight: 700
                                }
                            }}
                        >
                            {page.name}
                        </Button>
                    ))}
                </Box>
                <Box sx={{ flexGrow: 0 }}>
                    <Tooltip title="Open settings">
                    <IconButton onClick={handleOpenUserMenu} sx={{ p: 0 }}>
                        <Avatar alt="Remy Sharp" src="/static/images/avatar/2.jpg" />
                    </IconButton>
                    </Tooltip>
                    <Menu
                    sx={{ mt: '45px' }}
                    id="menu-appbar"
                    anchorEl={anchorElUser}
                    anchorOrigin={{
                        vertical: 'top',
                        horizontal: 'right',
                    }}
                    keepMounted
                    transformOrigin={{
                        vertical: 'top',
                        horizontal: 'right',
                    }}
                    open={Boolean(anchorElUser)}
                    onClose={handleCloseUserMenu}
                    >
                    {settings.map((setting) => (
                        <MenuItem key={setting} onClick={handleCloseUserMenu}>
                        <Typography sx={{ textAlign: 'center' }}>{setting}</Typography>
                        </MenuItem>
                    ))}
                    </Menu>
                </Box>
            </Toolbar>
      </Container>
    </AppBar>
  );
}
export default ResponsiveAppBar;
