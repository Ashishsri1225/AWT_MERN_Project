import React, { useState } from 'react'
import Card from '@material-ui/core/Card'
import CardContent from '@material-ui/core/CardContent'
import Button from '@material-ui/core/Button'
import TextField from '@material-ui/core/TextField'
import Typography from '@material-ui/core/Typography'
import ErrorOutlineRoundedIcon from '@material-ui/icons/ErrorOutlineRounded'
import CheckCircleOutlineRoundedIcon from '@material-ui/icons/CheckCircleOutlineRounded'
import { makeStyles } from '@material-ui/core/styles'
import Dialog from '@material-ui/core/Dialog'
import DialogActions from '@material-ui/core/DialogActions'
import DialogContent from '@material-ui/core/DialogContent'
import DialogContentText from '@material-ui/core/DialogContentText'
import DialogTitle from '@material-ui/core/DialogTitle'
import { create } from './api-user.js'
import { Link } from 'react-router-dom'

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
  dialogTitle: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
  },
}))

export default function Signup() {
  const classes = useStyles()
  const [values, setValues] = useState({
    name: '',
    password: '',
    email: '',
    open: false,
    error: '',
    loading: false,
  })

  const handleChange = (name) => (event) => {
    setValues((prev) => ({ ...prev, [name]: event.target.value, error: '' }))
  }

  const clickSubmit = (e) => {
    e.preventDefault()
    setValues((prev) => ({ ...prev, loading: true, error: '' }))
    const user = {
      name: values.name || undefined,
      email: values.email || undefined,
      password: values.password || undefined,
    }
    create(user).then((data) => {
      if (!data || data.error) {
        setValues((prev) => ({
          ...prev,
          loading: false,
          error: (data && data.error) || 'Could not create account.',
        }))
      } else {
        setValues((prev) => ({ ...prev, loading: false, error: '', open: true }))
      }
    })
  }

  return (
    <div className={classes.container}>
      <Card className={classes.card}>
        <CardContent>
          <div className={classes.header}>
            <Typography variant="h5" className={classes.title}>
              Create your account
            </Typography>
            <Typography variant="body2" color="textSecondary">
              Join Pulse to share posts and connect with others
            </Typography>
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
              {values.loading ? 'Creating account...' : 'Sign Up'}
            </Button>
          </form>

          <div className={classes.footer}>
            Already have an account? <Link to="/signin">Sign in</Link>
          </div>
        </CardContent>
      </Card>

      <Dialog open={values.open} disableBackdropClick={true}>
        <DialogTitle>
          <span className={classes.dialogTitle}>
            <CheckCircleOutlineRoundedIcon color="primary" />
            Account Created
          </span>
        </DialogTitle>
        <DialogContent>
          <DialogContentText>
            Your new account has been created successfully. Sign in to get started!
          </DialogContentText>
        </DialogContent>
        <DialogActions style={{ padding: '0 24px 16px' }}>
          <Link to="/signin">
            <Button color="primary" autoFocus variant="contained">
              Sign In
            </Button>
          </Link>
        </DialogActions>
      </Dialog>
    </div>
  )
}
