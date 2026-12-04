import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  Avatar,
  Box,
  Button,
  Divider,
  Drawer,
  IconButton,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Typography,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import { getUserInfo, logoutUser } from '../utils/userHelpers';

const navItems = [
  { label: 'Discover', to: '/discover' },
  { label: 'Community', to: '/community' },
  { label: 'How it works', to: '/how-it-works' },
];

function Navbar() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const user = useSelector((store) => store.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { name, photoUrl, initials } = getUserInfo(user);

  const handleLogout = async () => {
    setDrawerOpen(false);
    await logoutUser(dispatch, navigate);
  };

  return (
    <>
      {/* Desktop navigation */}
      <Box
        component="nav"
        aria-label="Primary navigation"
        sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center', gap: 3 }}
      >
        {navItems.map((item) => (
          <Button
            key={item.to}
            component={NavLink}
            to={item.to}
            disableRipple
            sx={{
              color: '#111111',
              textTransform: 'none',
              fontSize: '0.92rem',
              fontWeight: 500,
              px: 1,
              borderRadius: 0,
              '&:hover': {
                bgcolor: 'transparent',
                textDecoration: 'underline',
                textUnderlineOffset: '5px',
              },
              '&.active': {
                fontWeight: 700,
                textDecoration: 'underline',
                textUnderlineOffset: '5px',
              },
            }}
          >
            {item.label}
          </Button>
        ))}
      </Box>

      {/* Mobile menu button & drawer */}
      <IconButton
        color="inherit"
        aria-label="open navigation menu"
        onClick={() => setDrawerOpen(true)}
        sx={{ display: { xs: 'inline-flex', md: 'none' }, color: '#111111' }}
      >
        <MenuIcon />
      </IconButton>

      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
      >
        <Box sx={{ width: 240, bgcolor: '#f4f4ed', height: '100%' }} role="presentation">
          <List>
            {navItems.map((item) => (
              <ListItem key={item.to} disablePadding>
                <ListItemButton
                  component={NavLink}
                  to={item.to}
                  onClick={() => setDrawerOpen(false)}
                  sx={{
                    '&.active': {
                      bgcolor: 'rgba(17, 17, 17, 0.08)',
                      fontWeight: 700,
                    },
                  }}
                >
                  <ListItemText primary={item.label} />
                </ListItemButton>
              </ListItem>
            ))}
          </List>
          <Divider />
          {user ? (
            <Box sx={{ p: 2, display: 'flex', flexDirection: 'column', gap: 1 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25, mb: 1 }}>
                <Avatar
                  src={photoUrl || undefined}
                  alt={name}
                  sx={{
                    width: 32,
                    height: 32,
                    bgcolor: '#d6f542',
                    color: '#111111',
                    border: '1px solid #111111',
                    fontSize: '0.78rem',
                    fontWeight: 700,
                  }}
                >
                  {initials}
                </Avatar>
                <Typography variant="body2" fontWeight={700} noWrap>
                  {name}
                </Typography>
              </Box>
              <Button
                component={NavLink}
                to="/profile"
                onClick={() => setDrawerOpen(false)}
                sx={{
                  color: '#111111',
                  textTransform: 'none',
                  fontWeight: 500,
                  justifyContent: 'flex-start',
                }}
              >
                Profile
              </Button>
              <Button
                onClick={handleLogout}
                sx={{
                  bgcolor: '#d6f542',
                  color: '#111111',
                  border: '1px solid #111111',
                  borderRadius: 0,
                  textTransform: 'none',
                  fontWeight: 600,
                  '&:hover': { bgcolor: '#c9ea2f' },
                }}
              >
                Logout
              </Button>
            </Box>
          ) : (
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5, p: 2 }}>
              <Button
                component={NavLink}
                to="/login"
                onClick={() => setDrawerOpen(false)}
                sx={{
                  color: '#111111',
                  textTransform: 'none',
                  fontWeight: 500,
                  justifyContent: 'flex-start',
                }}
              >
                Log in
              </Button>
              <Button
                component={NavLink}
                to="/join"
                onClick={() => setDrawerOpen(false)}
                sx={{
                  bgcolor: '#d6f542',
                  color: '#111111',
                  border: '1px solid #111111',
                  borderRadius: 0,
                  textTransform: 'none',
                  fontWeight: 500,
                  '&:hover': { bgcolor: '#c9ea2f' },
                }}
              >
                Join the club ↗
              </Button>
            </Box>
          )}
        </Box>
      </Drawer>
    </>
  );
}

export default Navbar;
