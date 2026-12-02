import React, { useState, useEffect } from 'react'
import { makeStyles } from '@material-ui/core/styles'
import Card from '@material-ui/core/Card'
import List from '@material-ui/core/List'
import ListItem from '@material-ui/core/ListItem'
import ListItemAvatar from '@material-ui/core/ListItemAvatar'
import ListItemSecondaryAction from '@material-ui/core/ListItemSecondaryAction'
import ListItemText from '@material-ui/core/ListItemText'
import Avatar from '@material-ui/core/Avatar'
import IconButton from '@material-ui/core/IconButton'
import Typography from '@material-ui/core/Typography'
import TextField from '@material-ui/core/TextField'
import InputAdornment from '@material-ui/core/InputAdornment'
import Divider from '@material-ui/core/Divider'
import ArrowForwardRoundedIcon from '@material-ui/icons/ArrowForwardRounded'
import SearchRoundedIcon from '@material-ui/icons/SearchRounded'
import { Link } from 'react-router-dom'
import { list } from './api-user.js'
import { apiUrl } from './../config'

const useStyles = makeStyles((theme) => ({
  container: {
    maxWidth: 720,
    margin: '0 auto',
    padding: theme.spacing(4, 2),
  },
  card: {
    borderRadius: 16,
    overflow: 'hidden',
  },
  header: {
    padding: theme.spacing(3, 3, 2),
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing(2),
  },
  titleRow: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  searchField: {
    '& .MuiOutlinedInput-root': {
      borderRadius: 12,
      backgroundColor: '#f8fafc',
      '& fieldset': {
        borderColor: '#e2e8f0',
      },
    },
  },
  listItem: {
    padding: theme.spacing(1.5, 3),
    '&:hover': {
      backgroundColor: '#f8fafc',
    },
  },
  userName: {
    fontWeight: 600,
    color: theme.palette.text.primary,
  },
  emptyState: {
    padding: theme.spacing(4),
    textAlign: 'center',
    color: theme.palette.text.secondary,
  },
}))

export default function Users() {
  const classes = useStyles()
  const [users, setUsers] = useState([])
  const [query, setQuery] = useState('')

  useEffect(() => {
    const abortController = new AbortController()
    const signal = abortController.signal

    list(signal).then((data) => {
      if (data && data.error) {
        console.log(data.error)
      } else if (Array.isArray(data)) {
        setUsers(data)
      }
    })

    return function cleanup() {
      abortController.abort()
    }
  }, [])

  const filteredUsers = users.filter((u) =>
    u.name.toLowerCase().includes(query.trim().toLowerCase())
  )

  return (
    <div className={classes.container}>
      <Card className={classes.card}>
        <div className={classes.header}>
          <div className={classes.titleRow}>
            <Typography variant="h5">Discover People</Typography>
            <Typography variant="body2" color="textSecondary">
              {filteredUsers.length} {filteredUsers.length === 1 ? 'member' : 'members'}
            </Typography>
          </div>
          <TextField
            variant="outlined"
            size="small"
            placeholder="Search people by name..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className={classes.searchField}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchRoundedIcon color="action" fontSize="small" />
                </InputAdornment>
              ),
            }}
          />
        </div>
        <Divider />

        {filteredUsers.length === 0 ? (
          <Typography variant="body2" className={classes.emptyState}>
            No matching users found.
          </Typography>
        ) : (
          <List disablePadding>
            {filteredUsers.map((item, i) => (
              <Link to={'/user/' + item._id} key={item._id || i}>
                <ListItem button className={classes.listItem}>
                  <ListItemAvatar>
                    <Avatar src={apiUrl('/api/users/photo/' + item._id)} />
                  </ListItemAvatar>
                  <ListItemText
                    primary={<span className={classes.userName}>{item.name}</span>}
                    secondary={
                      item.created
                        ? 'Joined ' + new Date(item.created).toLocaleDateString()
                        : undefined
                    }
                  />
                  <ListItemSecondaryAction>
                    <IconButton edge="end" aria-label="View profile">
                      <ArrowForwardRoundedIcon />
                    </IconButton>
                  </ListItemSecondaryAction>
                </ListItem>
              </Link>
            ))}
          </List>
        )}
      </Card>
    </div>
  )
}
