import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { AppBar, Box, Button, Container, Toolbar, Typography } from '@mui/material';
import Navbar from './Navbar';
import UserMenu from './UserMenu';

function Header() {
  const user = useSelector((store) => store.user);

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        bgcolor: '#f4f4ed',
        color: '#111111',
        borderBottom: '1px solid rgba(17, 17, 17, 0.08)',
      }}
    >
      <Container maxWidth="lg">
        <Toolbar
          disableGutters
          sx={{
            minHeight: 72,
            justifyContent: 'space-between',
            gap: 2,
          }}
        >
          {/* Left: Logo */}
          <Box
            component={Link}
            to="/"
            sx={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 1.25,
              color: '#111111',
              textDecoration: 'none',
            }}
          >
            <Box
              sx={{
                width: 32,
                height: 32,
                bgcolor: '#111111',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                aria-hidden="true"
              >
                {/* Left bracket [ */}
                <path
                  d="M7 4H4V16H7"
                  stroke="#d6f542"
                  strokeWidth="2"
                  strokeLinecap="square"
                />
                {/* Center + */}
                <path
                  d="M10 6.5V13.5M6.5 10H13.5"
                  stroke="#d6f542"
                  strokeWidth="2"
                  strokeLinecap="square"
                />
                {/* Right bracket ] */}
                <path
                  d="M13 4H16V16H13"
                  stroke="#d6f542"
                  strokeWidth="2"
                  strokeLinecap="square"
                />
              </svg>
            </Box>

            <Box sx={{ display: 'inline-flex', alignItems: 'baseline', gap: 0.6 }}>
              <Typography
                component="span"
                sx={{
                  fontSize: '1.35rem',
                  fontWeight: 800,
                  letterSpacing: '-0.03em',
                  lineHeight: 1,
                }}
              >
                codebuddy
              </Typography>
              <Box
                component="span"
                sx={{
                  width: 5,
                  height: 5,
                  bgcolor: '#7d7d77',
                  display: 'inline-block',
                }}
              />
            </Box>
          </Box>

          {/* Center: Navigation */}
          <Navbar />

          {/* Right: Auth / CTA actions or logged-in user avatar */}
          <Box
            sx={{
              display: { xs: 'none', md: 'flex' },
              alignItems: 'center',
              gap: 2.5,
            }}
          >
            {user ? (
              <UserMenu user={user} />
            ) : (
              <>
                <Button
                  component={Link}
                  to="/login"
                  disableRipple
                  sx={{
                    color: '#111111',
                    textTransform: 'none',
                    fontSize: '0.92rem',
                    fontWeight: 500,
                    px: 1,
                    '&:hover': {
                      bgcolor: 'transparent',
                      textDecoration: 'underline',
                      textUnderlineOffset: '5px',
                    },
                  }}
                >
                  Log in
                </Button>

                <Button
                  component={Link}
                  to="/join"
                  disableElevation
                  sx={{
                    bgcolor: '#d6f542',
                    color: '#111111',
                    border: '1px solid #111111',
                    borderRadius: 0,
                    textTransform: 'none',
                    fontSize: '0.92rem',
                    fontWeight: 500,
                    px: 3,
                    py: 1.15,
                    lineHeight: 1.2,
                    '&:hover': {
                      bgcolor: '#c9ea2f',
                    },
                  }}
                >
                  Join the club ↗
                </Button>
              </>
            )}
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
}

export default Header;
