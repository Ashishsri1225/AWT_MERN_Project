import React, { useState, useEffect } from 'react'
import { makeStyles } from '@material-ui/core/styles'
import Card from '@material-ui/core/Card'
import CardMedia from '@material-ui/core/CardMedia'
import CardContent from '@material-ui/core/CardContent'
import Typography from '@material-ui/core/Typography'
import Button from '@material-ui/core/Button'
import Grid from '@material-ui/core/Grid'
import Box from '@material-ui/core/Box'
import Chip from '@material-ui/core/Chip'
import FavoriteRoundedIcon from '@material-ui/icons/FavoriteRounded'
import ChatBubbleRoundedIcon from '@material-ui/icons/ChatBubbleRounded'
import PhotoLibraryRoundedIcon from '@material-ui/icons/PhotoLibraryRounded'
import DynamicFeedRoundedIcon from '@material-ui/icons/DynamicFeedRounded'
import GroupAddRoundedIcon from '@material-ui/icons/GroupAddRounded'
import ArrowForwardRoundedIcon from '@material-ui/icons/ArrowForwardRounded'
import { Link } from 'react-router-dom'
import unicornbikeImg from './../assets/images/unicornbike.jpg'
import auth from './../auth/auth-helper'
import FindPeople from './../user/FindPeople'
import Newsfeed from './../post/Newsfeed'

const useStyles = makeStyles((theme) => ({
  root: {
    maxWidth: 1140,
    margin: '0 auto',
    padding: theme.spacing(4, 2, 6),
  },
  heroSection: {
    paddingTop: theme.spacing(2),
    paddingBottom: theme.spacing(5),
    alignItems: 'center',
  },
  eyebrow: {
    backgroundColor: 'rgba(79, 70, 229, 0.1)',
    color: theme.palette.primary.main,
    fontWeight: 700,
    fontSize: '0.78rem',
    letterSpacing: '0.03em',
    marginBottom: theme.spacing(2),
  },
  heroTitle: {
    fontSize: '2.75rem',
    lineHeight: 1.12,
    color: '#0f172a',
    marginBottom: theme.spacing(2),
    [theme.breakpoints.down('sm')]: {
      fontSize: '2.1rem',
    },
  },
  gradientText: {
    background: 'linear-gradient(135deg, #4f46e5 0%, #ec4899 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
  },
  heroSubtitle: {
    fontSize: '1.1rem',
    lineHeight: 1.6,
    color: '#475569',
    marginBottom: theme.spacing(3.5),
    maxWidth: 480,
  },
  ctaGroup: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: theme.spacing(1.5),
  },
  primaryCta: {
    padding: '12px 24px',
    fontSize: '0.98rem',
  },
  secondaryCta: {
    padding: '12px 24px',
    fontSize: '0.98rem',
    borderColor: '#cbd5e1',
    color: '#0f172a',
    backgroundColor: '#ffffff',
  },
  showcaseCard: {
    overflow: 'hidden',
    borderRadius: 20,
    boxShadow: '0 20px 50px rgba(15, 23, 42, 0.1)',
  },
  media: {
    height: 340,
  },
  showcaseFooter: {
    padding: theme.spacing(2, 2.5),
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: 8,
  },
  creditText: {
    fontSize: '0.78rem',
    color: '#64748b',
    '& a': {
      color: theme.palette.primary.main,
      fontWeight: 600,
    },
  },
  statsRow: {
    display: 'flex',
    alignItems: 'center',
    gap: 14,
    color: '#64748b',
    fontSize: '0.85rem',
    fontWeight: 600,
  },
  statItem: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 4,
  },
  featureCard: {
    padding: theme.spacing(3),
    height: '100%',
    transition: 'transform 0.2s ease, box-shadow 0.2s ease',
    '&:hover': {
      transform: 'translateY(-3px)',
      boxShadow: '0 12px 28px rgba(15, 23, 42, 0.08)',
    },
  },
  featureIcon: {
    width: 44,
    height: 44,
    borderRadius: 12,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: theme.spacing(2),
    backgroundColor: 'rgba(79, 70, 229, 0.1)',
    color: theme.palette.primary.main,
  },
  featureTitle: {
    marginBottom: theme.spacing(1),
    fontSize: '1.05rem',
  },
  stickySidebar: {
    position: 'sticky',
    top: 88,
    [theme.breakpoints.down('sm')]: {
      position: 'static',
    },
  },
}))

const features = [
  {
    icon: <PhotoLibraryRoundedIcon />,
    title: 'Rich Posts & Photos',
    desc: 'Share updates, stories, and photography with instant inline previews.',
  },
  {
    icon: <DynamicFeedRoundedIcon />,
    title: 'Curated Newsfeed',
    desc: 'Follow people you care about and keep up with their latest moments.',
  },
  {
    icon: <GroupAddRoundedIcon />,
    title: 'Grow Your Circle',
    desc: 'Discover new creators, customize your profile, and join conversations.',
  },
]

export default function Home({ history }) {
  const classes = useStyles()
  const [defaultPage, setDefaultPage] = useState(false)

  useEffect(() => {
    setDefaultPage(auth.isAuthenticated())
    const unlisten = history.listen(() => {
      setDefaultPage(auth.isAuthenticated())
    })
    return () => {
      unlisten()
    }
  }, [])

  return (
    <div className={classes.root}>
      {!defaultPage && (
        <>
          <Grid container spacing={5} className={classes.heroSection}>
            <Grid item xs={12} md={6}>
              <Chip label="MERN SOCIAL NETWORK" size="small" className={classes.eyebrow} />
              <Typography variant="h4" className={classes.heroTitle}>
                Connect, share, and{' '}
                <span className={classes.gradientText}>stay in the loop.</span>
              </Typography>
              <Typography className={classes.heroSubtitle}>
                A clean, fast space to publish your thoughts, share photos, follow friends, and
                discover interesting people.
              </Typography>
              <div className={classes.ctaGroup}>
                <Link to="/signup">
                  <Button
                    variant="contained"
                    color="primary"
                    className={classes.primaryCta}
                    endIcon={<ArrowForwardRoundedIcon />}
                  >
                    Create Free Account
                  </Button>
                </Link>
                <Link to="/signin">
                  <Button variant="outlined" className={classes.secondaryCta}>
                    Sign In
                  </Button>
                </Link>
              </div>
            </Grid>

            <Grid item xs={12} md={6}>
              <Card className={classes.showcaseCard}>
                <CardMedia
                  className={classes.media}
                  image={unicornbikeImg}
                  title="Featured Community Post"
                />
                <CardContent className={classes.showcaseFooter}>
                  <Typography className={classes.creditText}>
                    Photo by{' '}
                    <a
                      href="https://unsplash.com/@boudewijn_huysmans"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Boudewijn Huysmans
                    </a>{' '}
                    on Unsplash
                  </Typography>
                  <Box className={classes.statsRow}>
                    <span className={classes.statItem}>
                      <FavoriteRoundedIcon fontSize="small" color="secondary" /> 128
                    </span>
                    <span className={classes.statItem}>
                      <ChatBubbleRoundedIcon fontSize="small" color="primary" /> 24
                    </span>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          </Grid>

          <Grid container spacing={3}>
            {features.map((item, idx) => (
              <Grid item xs={12} md={4} key={idx}>
                <Card className={classes.featureCard}>
                  <div className={classes.featureIcon}>{item.icon}</div>
                  <Typography variant="h6" className={classes.featureTitle}>
                    {item.title}
                  </Typography>
                  <Typography variant="body2" color="textSecondary">
                    {item.desc}
                  </Typography>
                </Card>
              </Grid>
            ))}
          </Grid>
        </>
      )}

      {defaultPage && (
        <Grid container spacing={4}>
          <Grid item xs={12} md={8}>
            <Newsfeed />
          </Grid>
          <Grid item xs={12} md={4}>
            <div className={classes.stickySidebar}>
              <FindPeople />
            </div>
          </Grid>
        </Grid>
      )}
    </div>
  )
}
