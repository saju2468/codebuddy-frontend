import { Link } from 'react-router-dom';
import { Box, Button, Container, Typography } from '@mui/material';

function Footer() {
  return (
    <Box component="footer">
      {/* Top dark CTA banner */}
      <Box
        sx={{
          bgcolor: '#12130f',
          color: '#f4f4ed',
          py: { xs: 7, md: 10 },
        }}
      >
        <Container maxWidth="lg">
          <Box
            sx={{
              display: 'flex',
              flexDirection: { xs: 'column', md: 'row' },
              justifyContent: 'space-between',
              alignItems: { xs: 'flex-start', md: 'center' },
              gap: 4,
            }}
          >
            <Box>
              <Typography
                component="p"
                sx={{
                  fontFamily: 'monospace',
                  fontSize: '0.75rem',
                  letterSpacing: '0.16em',
                  color: '#c8eb3c',
                  textTransform: 'uppercase',
                  mb: 2.5,
                }}
              >
                YOUR NEXT COMMIT STARTS HERE.
              </Typography>

              <Typography
                component="h2"
                sx={{
                  fontSize: { xs: '2.1rem', sm: '2.85rem', md: '3.25rem' },
                  fontWeight: 500,
                  lineHeight: 1.15,
                  letterSpacing: '-0.03em',
                  color: '#f4f4ed',
                }}
              >
                Coding is better
                <br />
                with company.
              </Typography>
            </Box>

            <Button
              component={Link}
              to="/discover"
              disableElevation
              sx={{
                bgcolor: '#d6f542',
                color: '#111111',
                borderRadius: 0,
                textTransform: 'none',
                fontSize: '0.95rem',
                fontWeight: 600,
                px: 3.5,
                py: 1.75,
                flexShrink: 0,
                '&:hover': {
                  bgcolor: '#c9ea2f',
                },
              }}
            >
              Explore CodeBuddy ↗
            </Button>
          </Box>
        </Container>
      </Box>

      {/* Bottom light bar */}
      <Box
        sx={{
          bgcolor: '#f4f4ed',
          color: '#111111',
          py: { xs: 4, md: 5 },
        }}
      >
        <Container maxWidth="lg">
          <Box
            sx={{
              display: 'flex',
              flexDirection: { xs: 'column', sm: 'row' },
              justifyContent: 'space-between',
              alignItems: { xs: 'flex-start', sm: 'center' },
              gap: 3,
            }}
          >
            {/* Brand & tagline */}
            <Box>
              <Typography
                component={Link}
                to="/"
                sx={{
                  display: 'inline-block',
                  fontSize: '1.25rem',
                  fontWeight: 800,
                  letterSpacing: '-0.03em',
                  color: '#111111',
                  textDecoration: 'none',
                }}
              >
                codebuddy.
              </Typography>
              <Typography
                sx={{
                  fontSize: '0.82rem',
                  color: '#6b6b65',
                  mt: 0.5,
                }}
              >
                Made for humans who code.
              </Typography>
            </Box>

            {/* Footer links */}
            <Box
              component="nav"
              aria-label="Footer navigation"
              sx={{ display: 'flex', alignItems: 'center', gap: 3.5 }}
            >
              <Typography
                component={Link}
                to="/discover"
                sx={{
                  fontSize: '0.9rem',
                  fontWeight: 500,
                  color: '#111111',
                  textDecoration: 'none',
                  '&:hover': {
                    textDecoration: 'underline',
                    textUnderlineOffset: '4px',
                  },
                }}
              >
                Discover
              </Typography>
              <Typography
                component={Link}
                to="/how-it-works"
                sx={{
                  fontSize: '0.9rem',
                  fontWeight: 500,
                  color: '#111111',
                  textDecoration: 'none',
                  '&:hover': {
                    textDecoration: 'underline',
                    textUnderlineOffset: '4px',
                  },
                }}
              >
                How it works
              </Typography>
            </Box>

            {/* Copyright */}
            <Typography
              sx={{
                fontFamily: 'monospace',
                fontSize: '0.78rem',
                letterSpacing: '0.12em',
                color: '#6b6b65',
                textTransform: 'uppercase',
              }}
            >
              © 2026 CODEBUDDY
            </Typography>
          </Box>
        </Container>
      </Box>
    </Box>
  );
}

export default Footer;
