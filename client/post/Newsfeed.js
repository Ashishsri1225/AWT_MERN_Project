import React, { useState, useEffect } from 'react'
import { makeStyles } from '@material-ui/core/styles'
import Typography from '@material-ui/core/Typography'
import Paper from '@material-ui/core/Paper'
import DynamicFeedRoundedIcon from '@material-ui/icons/DynamicFeedRounded'
import auth from './../auth/auth-helper'
import PostList from './PostList'
import { listNewsFeed } from './api-post.js'
import NewPost from './NewPost'

const useStyles = makeStyles((theme) => ({
  root: {
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing(2.5),
  },
  sectionHeader: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: theme.spacing(0.5),
  },
  title: {
    fontWeight: 700,
    color: theme.palette.text.primary,
  },
  emptyState: {
    padding: theme.spacing(5, 3),
    textAlign: 'center',
    borderRadius: 16,
    border: '1px dashed #cbd5e1',
    backgroundColor: '#ffffff',
  },
  emptyIcon: {
    fontSize: 40,
    color: '#94a3b8',
    marginBottom: theme.spacing(1),
  },
}))

export default function Newsfeed() {
  const classes = useStyles()
  const [posts, setPosts] = useState([])
  const jwt = auth.isAuthenticated()

  useEffect(() => {
    const abortController = new AbortController()
    const signal = abortController.signal

    listNewsFeed(
      { userId: jwt.user._id },
      { t: jwt.token },
      signal
    ).then((data) => {
      if (data && data.error) {
        console.log(data.error)
      } else if (Array.isArray(data)) {
        setPosts(data)
      }
    })

    return function cleanup() {
      abortController.abort()
    }
  }, [])

  const addPost = (post) => {
    setPosts((prev) => [post, ...prev])
  }

  const removePost = (post) => {
    setPosts((prev) => prev.filter((item) => item._id !== post._id))
  }

  return (
    <div className={classes.root}>
      <div className={classes.sectionHeader}>
        <Typography variant="h6" className={classes.title}>
          Home Feed
        </Typography>
      </div>

      <NewPost addUpdate={addPost} />

      {posts.length === 0 ? (
        <Paper elevation={0} className={classes.emptyState}>
          <DynamicFeedRoundedIcon className={classes.emptyIcon} />
          <Typography variant="subtitle1" style={{ fontWeight: 600 }}>
            Your feed is quiet
          </Typography>
          <Typography variant="body2" color="textSecondary">
            Share your first post above or follow people on the right to see their updates.
          </Typography>
        </Paper>
      ) : (
        <PostList removeUpdate={removePost} posts={posts} />
      )}
    </div>
  )
}
