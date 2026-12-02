import React, { useState, useEffect } from 'react'
import auth from './../auth/auth-helper'
import { apiUrl } from './../config'
import Card from '@material-ui/core/Card'
import CardContent from '@material-ui/core/CardContent'
import CardActions from '@material-ui/core/CardActions'
import Button from '@material-ui/core/Button'
import TextField from '@material-ui/core/TextField'
import Typography from '@material-ui/core/Typography'
import Avatar from '@material-ui/core/Avatar'
import Chip from '@material-ui/core/Chip'
import ErrorOutlineRoundedIcon from '@material-ui/icons/ErrorOutlineRounded'
import SendRoundedIcon from '@material-ui/icons/SendRounded'
import PhotoCameraRoundedIcon from '@material-ui/icons/PhotoCameraRounded'
import PropTypes from 'prop-types'
import { makeStyles } from '@material-ui/core/styles'
import { create } from './api-post.js'

const useStyles = makeStyles((theme) => ({
  card: {
    borderRadius: 16,
    overflow: 'visible',
  },
  composerRow: {
    display: 'flex',
    gap: theme.spacing(2),
    alignItems: 'flex-start',
  },
  avatar: {
    width: 44,
    height: 44,
    marginTop: 4,
  },
  inputWrap: {
    flex: 1,
  },
  textField: {
    width: '100%',
    '& .MuiOutlinedInput-root': {
      borderRadius: 12,
      backgroundColor: '#f8fafc',
      '& fieldset': {
        borderColor: '#e2e8f0',
      },
      '&:hover fieldset': {
        borderColor: '#cbd5e1',
      },
    },
  },
  inputHidden: {
    display: 'none',
  },
  actions: {
    padding: theme.spacing(1, 2, 2),
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderTop: '1px solid #f1f5f9',
  },
  leftActions: {
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(1),
    flexWrap: 'wrap',
  },
  photoBtn: {
    color: '#475569',
    borderRadius: 10,
    '&:hover': {
      backgroundColor: '#f1f5f9',
      color: theme.palette.primary.main,
    },
  },
  errorRow: {
    display: 'flex',
    alignItems: 'center',
    gap: 6,
    marginTop: theme.spacing(1),
    color: theme.palette.error.main,
    fontSize: '0.85rem',
  },
}))

export default function NewPost(props) {
  const classes = useStyles()
  const [values, setValues] = useState({
    text: '',
    photo: '',
    error: '',
    user: {},
  })
  const jwt = auth.isAuthenticated()

  useEffect(() => {
    setValues((prev) => ({ ...prev, user: auth.isAuthenticated().user || {} }))
  }, [])

  const clickPost = () => {
    let postData = new FormData()
    postData.append('text', values.text)
    if (values.photo) {
      postData.append('photo', values.photo)
    }
    create(
      { userId: jwt.user._id },
      { t: jwt.token },
      postData
    ).then((data) => {
      if (data && data.error) {
        setValues((prev) => ({ ...prev, error: data.error }))
      } else if (data) {
        setValues((prev) => ({ ...prev, text: '', photo: '', error: '' }))
        props.addUpdate(data)
      }
    })
  }

  const handleChange = (name) => (event) => {
    const value = name === 'photo' ? event.target.files[0] : event.target.value
    setValues((prev) => ({ ...prev, [name]: value, error: '' }))
  }

  const photoURL = values.user._id
    ? apiUrl('/api/users/photo/' + values.user._id)
    : apiUrl('/api/users/defaultphoto')

  return (
    <Card className={classes.card}>
      <CardContent>
        <div className={classes.composerRow}>
          <Avatar src={photoURL} className={classes.avatar} />
          <div className={classes.inputWrap}>
            <TextField
              placeholder="What's on your mind?"
              multiline
              rows={3}
              variant="outlined"
              value={values.text}
              onChange={handleChange('text')}
              className={classes.textField}
            />
            {values.error && (
              <Typography component="div" className={classes.errorRow}>
                <ErrorOutlineRoundedIcon fontSize="small" />
                <span>{values.error}</span>
              </Typography>
            )}
          </div>
        </div>
      </CardContent>

      <CardActions className={classes.actions}>
        <div className={classes.leftActions}>
          <input
            accept="image/*"
            onChange={handleChange('photo')}
            className={classes.inputHidden}
            id="icon-button-file"
            type="file"
          />
          <label htmlFor="icon-button-file">
            <Button
              component="span"
              size="small"
              startIcon={<PhotoCameraRoundedIcon />}
              className={classes.photoBtn}
            >
              Add Photo
            </Button>
          </label>
          {values.photo && (
            <Chip
              size="small"
              label={values.photo.name}
              onDelete={() => setValues((prev) => ({ ...prev, photo: '' }))}
              color="primary"
              variant="outlined"
            />
          )}
        </div>

        <Button
          color="primary"
          variant="contained"
          disabled={!values.text.trim()}
          onClick={clickPost}
          endIcon={<SendRoundedIcon />}
        >
          Post
        </Button>
      </CardActions>
    </Card>
  )
}

NewPost.propTypes = {
  addUpdate: PropTypes.func.isRequired,
}
