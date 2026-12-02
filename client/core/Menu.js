import React from 'react'
import { makeStyles } from '@material-ui/core/styles'
import AppBar from '@material-ui/core/AppBar'
import Toolbar from '@material-ui/core/Toolbar'
import Typography from '@material-ui/core/Typography'
import Button from '@material-ui/core/Button'
import Avatar from '@material-ui/core/Avatar'
import HomeRoundedIcon from '@material-ui/icons/HomeRounded'
import PeopleAltRoundedIcon from '@material-ui/icons/PeopleAltRounded'
import ExitToAppRoundedIcon from '@material-ui/icons/ExitToAppRounded'
import BoltRoundedIcon from '@material-ui/icons/FlashOnRounded'
import auth from './../auth/auth-helper'
import { apiUrl } from './../config'
import { Link, withRouter } from 'react-router-dom'

const useStyles = makeStyles((theme) => ({
  appBar: {
    backgroundColor: 'rgba(255, 255, 255, 0.88)',
    backdropFilter: 'blur(12px)',
    borderBottom: '1px solid #e2e8f0',
    color: theme.palette.text.primary,
  },
  toolbar: {
    width: '100%',
    maxWidth: 1140,
    margin: '0 auto',
    padding: '0 16px',
    minHeight: 64,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  brandLink: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    textDecoration: 'none',
  },
  brandBadge: {
    width: 36,
    height: 36,
    borderRadius: 10,
    background: 'linear-gradient(135deg, #4f46e5 0%, #ec4899 100%)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: '#ffffff',
    boxShadow: '0 4px 12px rgba(79, 70, 229, 0.25)',
  },
  brandTitle: {
    fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
    fontWeight: 800,
    fontSize: '1.25rem',
    letterSpacing: '-0.03em',
    color: '#0f172a',
  },
  navGroup: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
  },
  navButton: {
    borderRadius: 10,
    padding: '6px 14px',
    fontWeight: 600,
    fontSize: '0.9rem',
    color: '#475569',
    '&:hover': {
      backgroundColor: '#f1f5f9',
      color: '#0f172a',
    },
  },
  navButtonActive: {
    borderRadius: 10,
    padding: '6px 14px',
    fontWeight: 600,
    fontSize: '0.9rem',
    color: '#4f46e5',
    backgroundColor: 'rgba(79, 70, 229, 0.08)',
    '&:hover': {
      backgroundColor: 'rgba(79, 70, 229, 0.14)',
    },
  },
  profileChip: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    padding: '4px 12px 4px 4px',
    borderRadius: 999,
    border: '1px solid #e2e8f0',
    backgroundColor: '#ffffff',
    transition: 'all 0.15s ease',
    '&:hover': {
      borderColor: '#cbd5e1',
      backgroundColor: '#f8fafc',
    },
  },
  profileChipActive: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    padding: '4px 12px 4px 4px',
    borderRadius: 999,
    border: '1px solid #4f46e5',
    backgroundColor: 'rgba(79, 70, 229, 0.06)',
  },
  smallAvatar: {
    width: 28,
    height: 28,
  },
  profileName: {
    fontSize: '0.875rem',
    fontWeight: 600,
    color: '#0f172a',
    [theme.breakpoints.down('xs')]: {
      display: 'none',
    },
  },
  signOutBtn: {
    borderRadius: 10,
    color: '#64748b',
    minWidth: 'auto',
    padding: '6px 12px',
    '&:hover': {
      color: '#e11d48',
      backgroundColor: 'rgba(244, 63, 94, 0.08)',
    },
  },
}))

const Menu = withRouter(({ history }) => {
  const classes = useStyles()
  const jwt = auth.isAuthenticated()
  const pathname = history.location.pathname

  return (
    <AppBar position="sticky" elevation={0} className={classes.appBar}>
      <Toolbar className={classes.toolbar}>
        <Link to="/" className={classes.brandLink}>
          <div className={classes.brandBadge}>
            <BoltRoundedIcon fontSize="small" />
          </div>
          <Typography variant="h6" className={classes.brandTitle}>
            Pulse
          </Typography>
        </Link>

        <div className={classes.navGroup}>
          <Link to="/">
            <Button
              startIcon={<HomeRoundedIcon />}
              className={pathname === '/' ? classes.navButtonActive : classes.navButton}
            >
              Feed
            </Button>
          </Link>

          <Link to="/users">
            <Button
              startIcon={<PeopleAltRoundedIcon />}
              className={pathname === '/users' ? classes.navButtonActive : classes.navButton}
            >
              People
            </Button>
          </Link>

          {!jwt && (
            <>
              <Link to="/signin">
                <Button
                  className={pathname === '/signin' ? classes.navButtonActive : classes.navButton}
                >
                  Sign In
                </Button>
              </Link>
              <Link to="/signup">
                <Button variant="contained" color="primary" size="small">
                  Get Started
                </Button>
              </Link>
            </>
          )}

          {jwt && (
            <>
              <Link to={`/user/${jwt.user._id}`}>
                <div
                  className={
                    pathname === `/user/${jwt.user._id}`
                      ? classes.profileChipActive
                      : classes.profileChip
                  }
                >
                  <Avatar
                    src={apiUrl(`/api/users/photo/${jwt.user._id}`)}
                    className={classes.smallAvatar}
                  />
                  <span className={classes.profileName}>{jwt.user.name}</span>
                </div>
              </Link>
              <Button
                className={classes.signOutBtn}
                startIcon={<ExitToAppRoundedIcon />}
                onClick={() => {
                  auth.clearJWT(() => history.push('/'))
                }}
              >
                Sign out
              </Button>
            </>
          )}
        </div>
      </Toolbar>
    </AppBar>
  )
})

export default Menu
