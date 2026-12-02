import React, { useState, useEffect } from 'react'
import { makeStyles } from '@material-ui/core/styles'
import Card from '@material-ui/core/Card'
import List from '@material-ui/core/List'
import ListItem from '@material-ui/core/ListItem'
import ListItemAvatar from '@material-ui/core/ListItemAvatar'
import ListItemSecondaryAction from '@material-ui/core/ListItemSecondaryAction'
import ListItemText from '@material-ui/core/ListItemText'
import Avatar from '@material-ui/core/Avatar'
import Button from '@material-ui/core/Button'
import Typography from '@material-ui/core/Typography'
import Divider from '@material-ui/core/Divider'
import PersonAddRoundedIcon from '@material-ui/icons/PersonAddRounded'
import { Link } from 'react-router-dom'
import { findPeople, follow } from './api-user.js'
import { apiUrl } from './../config'
import auth from './../auth/auth-helper'
import Snackbar from '@material-ui/core/Snackbar'

const useStyles = makeStyles((theme) => ({
  card: {
    borderRadius: 16,
    overflow: 'hidden',
  },
  header: {
    padding: theme.spacing(2, 2.5),
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  title: {
    fontWeight: 700,
    fontSize: '1.05rem',
  },
  seeAll: {
    fontSize: '0.82rem',
    fontWeight: 600,
    color: theme.palette.primary.main,
  },
  listItem: {
    paddingLeft: theme.spacing(2.5),
    paddingRight: theme.spacing(2.5),
    '&:hover': {
      backgroundColor: '#f8fafc',
    },
  },
  userName: {
    fontWeight: 600,
    fontSize: '0.92rem',
    color: theme.palette.text.primary,
    '&:hover': {
      color: theme.palette.primary.main,
    },
  },
  followBtn: {
    borderRadius: 999,
    padding: '4px 14px',
    fontSize: '0.8rem',
  },
  emptyText: {
    padding: theme.spacing(3),
    textAlign: 'center',
    color: theme.palette.text.secondary,
  },
}))

export default function FindPeople() {
  const classes = useStyles()
  const [values, setValues] = useState({
    users: [],
    open: false,
    followMessage: '',
  })
  const jwt = auth.isAuthenticated()

  useEffect(() => {
    const abortController = new AbortController()
    const signal = abortController.signal

    findPeople(
      { userId: jwt.user._id },
      { t: jwt.token },
      signal
    ).then((data) => {
      if (data && data.error) {
        console.log(data.error)
      } else if (Array.isArray(data)) {
        setValues((prev) => ({ ...prev, users: data }))
      }
    })

    return function cleanup() {
      abortController.abort()
    }
  }, [])

  const clickFollow = (user, index) => {
    follow(
      { userId: jwt.user._id },
      { t: jwt.token },
      user._id
    ).then((data) => {
      if (data && data.error) {
        console.log(data.error)
      } else {
        setValues((prev) => ({
          ...prev,
          users: prev.users.filter((_, idx) => idx !== index),
          open: true,
          followMessage: `Following ${user.name}!`,
        }))
      }
    })
  }

  const handleRequestClose = () => {
    setValues((prev) => ({ ...prev, open: false }))
  }

  return (
    <div>
      <Card className={classes.card}>
        <div className={classes.header}>
          <Typography variant="h6" className={classes.title}>
            Who to follow
          </Typography>
          <Link to="/users" className={classes.seeAll}>
            See all
          </Link>
        </div>
        <Divider />

        {values.users.length === 0 ? (
          <Typography variant="body2" className={classes.emptyText}>
            You're all caught up! Check back later for new people.
          </Typography>
        ) : (
          <List disablePadding>
            {values.users.slice(0, 6).map((item, i) => (
              <ListItem key={item._id || i} className={classes.listItem}>
                <ListItemAvatar>
                  <Link to={'/user/' + item._id}>
                    <Avatar src={apiUrl('/api/users/photo/' + item._id)} />
                  </Link>
                </ListItemAvatar>
                <ListItemText
                  primary={
                    <Link to={'/user/' + item._id} className={classes.userName}>
                      {item.name}
                    </Link>
                  }
                />
                <ListItemSecondaryAction>
                  <Button
                    aria-label="Follow"
                    variant="outlined"
                    color="primary"
                    size="small"
                    className={classes.followBtn}
                    startIcon={<PersonAddRoundedIcon style={{ fontSize: 16 }} />}
                    onClick={() => clickFollow(item, i)}
                  >
                    Follow
                  </Button>
                </ListItemSecondaryAction>
              </ListItem>
            ))}
          </List>
        )}
      </Card>

      <Snackbar
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        open={values.open}
        onClose={handleRequestClose}
        autoHideDuration={4000}
        message={values.followMessage}
      />
    </div>
  )
}
