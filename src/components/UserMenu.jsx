import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import {
  Avatar,
  Box,
  Divider,
  IconButton,
  ListItemIcon,
  Menu,
  MenuItem,
  Typography,
} from '@mui/material';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import PersonOutlinedIcon from '@mui/icons-material/PersonOutlined';
import LogoutIcon from '@mui/icons-material/Logout';
import { getUserInfo, logoutUser } from '../utils/userHelpers';

function UserMenu({ user }) {
  const [anchorEl, setAnchorEl] = useState(null);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const open = Boolean(anchorEl);
  const { name, email, photoUrl, initials } = getUserInfo(user);

  const handleClose = () => setAnchorEl(null);

  const handleProfile = () => {
    handleClose();
    navigate('/profile');
  };

  const handleLogout = async () => {
    handleClose();
    await logoutUser(dispatch, navigate);
  };

  return (
    <Box>
      <IconButton
        onClick={(e) => setAnchorEl(e.currentTarget)}
        aria-controls={open ? 'user-menu' : undefined}
        aria-haspopup="true"
        aria-expanded={open ? 'true' : undefined}
        aria-label="Open user menu"
        disableRipple
        sx={{
          p: 0.5,
          borderRadius: 0,
          gap: 0.5,
          color: '#111111',
          '&:hover': { bgcolor: 'transparent' },
        }}
      >
        <Avatar
          src={photoUrl || undefined}
          alt={name}
          sx={{
            width: 34,
            height: 34,
            bgcolor: '#d6f542',
            color: '#111111',
            border: '1px solid #111111',
            fontSize: '0.82rem',
            fontWeight: 700,
          }}
        >
          {initials}
        </Avatar>
        <KeyboardArrowDownIcon fontSize="small" />
      </IconButton>

      <Menu
        id="user-menu"
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
        slotProps={{
          paper: {
            elevation: 0,
            sx: {
              mt: 1,
              minWidth: 190,
              borderRadius: 0,
              border: '1px solid #111111',
              bgcolor: '#fafaf5',
              boxShadow: '4px 4px 0px #111111',
            },
          },
        }}
      >
        <Box sx={{ px: 2, py: 1 }}>
          <Typography variant="body2" fontWeight={700} color="#111111" noWrap>
            {name}
          </Typography>
          {email && (
            <Typography variant="caption" color="#6b6b65" noWrap display="block">
              {email}
            </Typography>
          )}
        </Box>
        <Divider sx={{ borderColor: 'rgba(17, 17, 17, 0.12)' }} />

        <MenuItem onClick={handleProfile} sx={{ py: 1.1, fontSize: '0.9rem' }}>
          <ListItemIcon>
            <PersonOutlinedIcon fontSize="small" sx={{ color: '#111111' }} />
          </ListItemIcon>
          Profile
        </MenuItem>

        <MenuItem onClick={handleLogout} sx={{ py: 1.1, fontSize: '0.9rem' }}>
          <ListItemIcon>
            <LogoutIcon fontSize="small" sx={{ color: '#111111' }} />
          </ListItemIcon>
          Logout
        </MenuItem>
      </Menu>
    </Box>
  );
}

export default UserMenu;
