import React, { useState } from 'react'
import Card from '@material-ui/core/Card'
import CardContent from '@material-ui/core/CardContent'
import Button from '@material-ui/core/Button'
import TextField from '@material-ui/core/TextField'
import Typography from '@material-ui/core/Typography'
import ErrorOutlineRoundedIcon from '@material-ui/icons/ErrorOutlineRounded'
import { makeStyles } from '@material-ui/core/styles'
import auth from './../auth/auth-helper'
import { Redirect, Link } from 'react-router-dom'
import { signin } from './api-auth.js'

const useStyles = makeStyles((theme) => ({
  container: {
    maxWidth: 440,
    margin: '0 auto',
    padding: theme.spacing(7, 2),
  },
  card: {
    borderRadius: 18,
    padding: theme.spacing(2),
  },
  header: {
    textAlign: 'center',
    marginBottom: theme.spacing(3),
  },
  title: {
    marginBottom: theme.spacing(0.5),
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
  submit: {
    width: '100%',
    padding: '12px 0',
    fontSize: '1rem',
  },
  footer: {
    textAlign: 'center',
    marginTop: theme.spacing(2.5),
    fontSize: '0.9rem',
    color: theme.palette.text.secondary,
    '& a': {
      color: theme.palette.primary.main,
      fontWeight: 600,
    },
  },
}))

export default function Signin(props) {
  const classes = useStyles()
  const [values, setValues] = useState({
    email: '',
    password: '',
    error: '',
    redirectToReferrer: false,
    loading: false,
  })

  const clickSubmit = (e) => {
    e.preventDefault()
    setValues((prev) => ({ ...prev, loading: true, error: '' }))
    const user = {
      email: values.email || undefined,
      password: values.password || undefined,
    }

    signin(user).then((data) => {
      if (!data || data.error) {
        setValues((prev) => ({
          ...prev,
          loading: false,
          error: (data && data.error) || 'Could not sign in.',
        }))
      } else {
        auth.authenticate(data, () => {
          setValues((prev) => ({
            ...prev,
            loading: false,
            error: '',
            redirectToReferrer: true,
          }))
        })
      }
    })
  }

  const handleChange = (name) => (event) => {
    setValues((prev) => ({ ...prev, [name]: event.target.value, error: '' }))
  }

  const { from } = props.location.state || {
    from: { pathname: '/' },
  }

  if (values.redirectToReferrer) {
    return <Redirect to={from} />
  }

  return (
    <div className={classes.container}>
      <Card className={classes.card}>
        <CardContent>
          <div className={classes.header}>
            <Typography variant="h5" className={classes.title}>
              Welcome back
            </Typography>
            <Typography variant="body2" color="textSecondary">
              Sign in to your Pulse account
            </Typography>
          </div>

          <form onSubmit={clickSubmit}>
            <TextField
              id="email"
              type="email"
              label="Email address"
              variant="outlined"
              fullWidth
              className={classes.field}
              value={values.email}
              onChange={handleChange('email')}
            />
            <TextField
              id="password"
              type="password"
              label="Password"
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

            <Button
              color="primary"
              variant="contained"
              type="submit"
              disabled={values.loading}
              className={classes.submit}
            >
              {values.loading ? 'Signing in...' : 'Sign In'}
            </Button>
          </form>

          <div className={classes.footer}>
            Don't have an account? <Link to="/signup">Create one</Link>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
