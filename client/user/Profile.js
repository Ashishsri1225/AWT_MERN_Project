import React, { useState, useEffect } from 'react'
import { makeStyles } from '@material-ui/core/styles'
import Card from '@material-ui/core/Card'
import Avatar from '@material-ui/core/Avatar'
import IconButton from '@material-ui/core/IconButton'
import Typography from '@material-ui/core/Typography'
import EditRoundedIcon from '@material-ui/icons/EditRounded'
import CalendarTodayRoundedIcon from '@material-ui/icons/CalendarTodayRounded'
import Divider from '@material-ui/core/Divider'
import DeleteUser from './DeleteUser'
import auth from './../auth/auth-helper'
import { apiUrl } from './../config'
import { read } from './api-user.js'
import { Redirect, Link } from 'react-router-dom'
import FollowProfileButton from './../user/FollowProfileButton'
import ProfileTabs from './../user/ProfileTabs'
import { listByUser } from './../post/api-post.js'

const useStyles = makeStyles((theme) => ({
  container: {
    maxWidth: 760,
    margin: '0 auto',
    padding: theme.spacing(4, 2),
  },
  card: {
    borderRadius: 18,
    overflow: 'hidden',
  },
  coverBanner: {
    height: 140,
    background: 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 50%, #ec4899 100%)',
  },
  profileHeader: {
    padding: theme.spacing(0, 3, 3),
  },
  avatarRow: {
    display: 'flex',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    marginTop: -44,
    marginBottom: theme.spacing(2),
  },
  bigAvatar: {
    width: 92,
    height: 92,
    border: '4px solid #ffffff',
    boxShadow: '0 4px 14px rgba(15, 23, 42, 0.12)',
    backgroundColor: '#e2e8f0',
  },
  actionButtons: {
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(1),
  },
  userName: {
    fontWeight: 800,
    color: theme.palette.text.primary,
  },
  userEmail: {
    color: theme.palette.text.secondary,
    fontSize: '0.92rem',
    marginBottom: theme.spacing(1.5),
  },
  aboutText: {
    color: '#334155',
    marginBottom: theme.spacing(1.5),
    lineHeight: 1.55,
  },
  joinedRow: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 6,
    fontSize: '0.82rem',
    color: theme.palette.text.secondary,
    marginBottom: theme.spacing(2),
  },
  statsRow: {
    display: 'flex',
    gap: theme.spacing(3),
    paddingTop: theme.spacing(1),
  },
  statItem: {
    fontSize: '0.9rem',
    color: theme.palette.text.secondary,
    '& strong': {
      color: theme.palette.text.primary,
      fontWeight: 700,
    },
  },
}))

export default function Profile({ match }) {
  const classes = useStyles()
  const [values, setValues] = useState({
    user: { following: [], followers: [] },
    redirectToSignin: false,
    following: false,
  })
  const [posts, setPosts] = useState([])
  const jwt = auth.isAuthenticated()

  useEffect(() => {
    if (!jwt) {
      setValues((prev) => ({ ...prev, redirectToSignin: true }))
      return
    }
    const abortController = new AbortController()
    const signal = abortController.signal

    read(
      { userId: match.params.userId },
      { t: jwt.token },
      signal
    ).then((data) => {
      if (!data || data.error) {
        setValues((prev) => ({ ...prev, redirectToSignin: true }))
      } else {
        let following = checkFollow(data)
        setValues((prev) => ({ ...prev, user: data, following: following }))
        loadPosts(data._id)
      }
    })

    return function cleanup() {
      abortController.abort()
    }
  }, [match.params.userId])

  const checkFollow = (user) => {
    if (!jwt || !jwt.user || !user.followers) return false
    return user.followers.some((follower) => follower._id === jwt.user._id)
  }

  const clickFollowButton = (callApi) => {
    callApi(
      { userId: jwt.user._id },
      { t: jwt.token },
      values.user._id
    ).then((data) => {
      if (data && data.error) {
        setValues((prev) => ({ ...prev, error: data.error }))
      } else if (data) {
        setValues((prev) => ({ ...prev, user: data, following: !prev.following }))
      }
    })
  }

  const loadPosts = (userId) => {
    listByUser(
      { userId: userId },
      { t: jwt.token }
    ).then((data) => {
      if (data && data.error) {
        console.log(data.error)
      } else if (Array.isArray(data)) {
        setPosts(data)
      }
    })
  }

  const removePost = (post) => {
    setPosts((prev) => prev.filter((item) => item._id !== post._id))
  }

  const photoUrl = values.user._id
    ? apiUrl(`/api/users/photo/${values.user._id}?${new Date().getTime()}`)
    : apiUrl('/api/users/defaultphoto')

  if (values.redirectToSignin) {
    return <Redirect to="/signin" />
  }

  return (
    <div className={classes.container}>
      <Card className={classes.card}>
        <div className={classes.coverBanner} />

        <div className={classes.profileHeader}>
          <div className={classes.avatarRow}>
            <Avatar src={photoUrl} className={classes.bigAvatar} />
            <div className={classes.actionButtons}>
              {jwt && jwt.user && jwt.user._id === values.user._id ? (
                <>
                  <Link to={'/user/edit/' + values.user._id}>
                    <IconButton aria-label="Edit" color="primary">
                      <EditRoundedIcon />
                    </IconButton>
                  </Link>
                  <DeleteUser userId={values.user._id} />
                </>
              ) : (
                <FollowProfileButton
                  following={values.following}
                  onButtonClick={clickFollowButton}
                />
              )}
            </div>
          </div>

          <Typography variant="h5" className={classes.userName}>
            {values.user.name}
          </Typography>
          <Typography className={classes.userEmail}>{values.user.email}</Typography>

          {values.user.about && (
            <Typography variant="body1" className={classes.aboutText}>
              {values.user.about}
            </Typography>
          )}

          {values.user.created && (
            <div className={classes.joinedRow}>
              <CalendarTodayRoundedIcon style={{ fontSize: 15 }} />
              <span>
                Joined{' '}
                {new Date(values.user.created).toLocaleDateString(undefined, {
                  month: 'long',
                  year: 'numeric',
                })}
              </span>
            </div>
          )}

          <div className={classes.statsRow}>
            <span className={classes.statItem}>
              <strong>{posts.length}</strong> Posts
            </span>
            <span className={classes.statItem}>
              <strong>{values.user.following ? values.user.following.length : 0}</strong> Following
            </span>
            <span className={classes.statItem}>
              <strong>{values.user.followers ? values.user.followers.length : 0}</strong> Followers
            </span>
          </div>
        </div>

        <Divider />
        <ProfileTabs user={values.user} posts={posts} removePostUpdate={removePost} />
      </Card>
    </div>
  )
}
