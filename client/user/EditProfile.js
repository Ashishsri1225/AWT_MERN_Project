import React, { useEffect, useState } from 'react'
import Card from '@material-ui/core/Card'
import CardContent from '@material-ui/core/CardContent'
import Button from '@material-ui/core/Button'
import TextField from '@material-ui/core/TextField'
import Typography from '@material-ui/core/Typography'
import Avatar from '@material-ui/core/Avatar'
import Chip from '@material-ui/core/Chip'
import ErrorOutlineRoundedIcon from '@material-ui/icons/ErrorOutlineRounded'
import AddPhotoAlternateRoundedIcon from '@material-ui/icons/AddPhotoAlternateRounded'
import { makeStyles } from '@material-ui/core/styles'
import auth from './../auth/auth-helper'
import { apiUrl } from './../config'
import { read, update } from './api-user.js'
import { Redirect, Link } from 'react-router-dom'

const useStyles = makeStyles((theme) => ({
  container: {
    maxWidth: 520,
    margin: '0 auto',
    padding: theme.spacing(5, 2),
  },
  card: {
    borderRadius: 18,
    padding: theme.spacing(2),
  },
  header: {
    textAlign: 'center',
    marginBottom: theme.spacing(3),
  },
  avatarWrap: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: theme.spacing(1.5),
    marginBottom: theme.spacing(3),
  },
  bigAvatar: {
    width: 84,
    height: 84,
    border: '3px solid #e2e8f0',
  },
  inputHidden: {
    display: 'none',
  },
  field: {
    marginBottom: theme.spacing(2),
    '& .MuiOutlinedInput-root': {
      borderRadius: 12,
    },
  },
  errorBanner: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    padding: theme.spacing(1.25, 1.5),
    borderRadius: 10,
    backgroundColor: 'rgba(244, 63, 94, 0.08)',
    color: theme.palette.error.main,
    fontSize: '0.88rem',
    marginBottom: theme.spacing(2),
  },
  actions: {
    display: 'flex',
    justifyContent: 'flex-end',
    gap: theme.spacing(1.5),
    marginTop: theme.spacing(1),
  },
}))

export default function EditProfile({ match }) {
  const classes = useStyles()
  const [values, setValues] = useState({
    name: '',
    about: '',
    photo: '',
    email: '',
    password: '',
    redirectToProfile: false,
    error: '',
    id: '',
  })
  const jwt = auth.isAuthenticated()

  useEffect(() => {
    const abortController = new AbortController()
    const signal = abortController.signal

    read(
      { userId: match.params.userId },
      { t: jwt.token },
      signal
    ).then((data) => {
      if (data && data.error) {
        setValues((prev) => ({ ...prev, error: data.error }))
      } else if (data) {
        setValues((prev) => ({
          ...prev,
          id: data._id,
          name: data.name || '',
          email: data.email || '',
          about: data.about || '',
        }))
      }
    })

    return function cleanup() {
      abortController.abort()
    }
  }, [match.params.userId])

  const clickSubmit = (e) => {
    e.preventDefault()
    let userData = new FormData()
    values.name && userData.append('name', values.name)
    values.email && userData.append('email', values.email)
    values.password && userData.append('password', values.password)
    values.about !== undefined && userData.append('about', values.about)
    values.photo && userData.append('photo', values.photo)

    update(
      { userId: match.params.userId },
      { t: jwt.token },
      userData
    ).then((data) => {
      if (data && data.error) {
        setValues((prev) => ({ ...prev, error: data.error }))
      } else {
        setValues((prev) => ({ ...prev, redirectToProfile: true }))
      }
    })
  }

  const handleChange = (name) => (event) => {
    const value = name === 'photo' ? event.target.files[0] : event.target.value
    setValues((prev) => ({ ...prev, [name]: value, error: '' }))
  }

  const photoUrl = values.id
    ? apiUrl(`/api/users/photo/${values.id}?${new Date().getTime()}`)
    : apiUrl('/api/users/defaultphoto')

  if (values.redirectToProfile) {
    return <Redirect to={'/user/' + values.id} />
  }

  return (
    <div className={classes.container}>
      <Card className={classes.card}>
        <CardContent>
          <div className={classes.header}>
            <Typography variant="h5">Edit Profile</Typography>
            <Typography variant="body2" color="textSecondary">
              Update your public profile and account details
            </Typography>
          </div>

          <div className={classes.avatarWrap}>
            <Avatar src={photoUrl} className={classes.bigAvatar} />
            <input
              accept="image/*"
              onChange={handleChange('photo')}
              className={classes.inputHidden}
              id="icon-button-file"
              type="file"
            />
            <label htmlFor="icon-button-file">
              <Button
                variant="outlined"
                size="small"
                component="span"
                startIcon={<AddPhotoAlternateRoundedIcon />}
              >
                Change Photo
              </Button>
            </label>
            {values.photo && (
              <Chip
                size="small"
                label={values.photo.name}
                onDelete={() => setValues((prev) => ({ ...prev, photo: '' }))}
              />
            )}
          </div>

          <form onSubmit={clickSubmit}>
            <TextField
              id="name"
              label="Full Name"
              variant="outlined"
              fullWidth
              className={classes.field}
              value={values.name}
              onChange={handleChange('name')}
            />
            <TextField
              id="multiline-flexible"
              label="About"
              multiline
              rows={3}
              variant="outlined"
              fullWidth
              placeholder="Tell people a bit about yourself..."
              value={values.about}
              onChange={handleChange('about')}
              className={classes.field}
            />
            <TextField
              id="email"
              type="email"
              label="Email"
              variant="outlined"
              fullWidth
              className={classes.field}
              value={values.email}
              onChange={handleChange('email')}
            />
            <TextField
              id="password"
              type="password"
              label="New Password (optional)"
              variant="outlined"
              fullWidth
              className={classes.field}
              value={values.password}
              onChange={handleChange('password')}
            />

            {values.error && (
              <div className={classes.errorBanner}>
                <ErrorOutlineRoundedIcon fontSize="small" />
                <span>{values.error}</span>
              </div>
            )}

            <div className={classes.actions}>
              <Link to={'/user/' + (values.id || match.params.userId)}>
                <Button variant="outlined">Cancel</Button>
              </Link>
              <Button color="primary" variant="contained" type="submit">
                Save Changes
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
