import React, { useState } from 'react'
import auth from './../auth/auth-helper'
import { apiUrl } from './../config'
import Card from '@material-ui/core/Card'
import CardHeader from '@material-ui/core/CardHeader'
import CardContent from '@material-ui/core/CardContent'
import CardActions from '@material-ui/core/CardActions'
import Typography from '@material-ui/core/Typography'
import Avatar from '@material-ui/core/Avatar'
import IconButton from '@material-ui/core/IconButton'
import Button from '@material-ui/core/Button'
import DeleteOutlineRoundedIcon from '@material-ui/icons/DeleteOutlineRounded'
import FavoriteRoundedIcon from '@material-ui/icons/FavoriteRounded'
import FavoriteBorderRoundedIcon from '@material-ui/icons/FavoriteBorderRounded'
import ChatBubbleOutlineRoundedIcon from '@material-ui/icons/ChatBubbleOutlineRounded'
import Divider from '@material-ui/core/Divider'
import PropTypes from 'prop-types'
import { makeStyles } from '@material-ui/core/styles'
import { Link } from 'react-router-dom'
import { remove, like, unlike } from './api-post.js'
import Comments from './Comments'

const useStyles = makeStyles((theme) => ({
  card: {
    marginBottom: theme.spacing(2.5),
    borderRadius: 16,
    backgroundColor: '#ffffff',
  },
  cardHeader: {
    padding: theme.spacing(2, 2.5, 1),
  },
  authorLink: {
    fontWeight: 700,
    fontSize: '0.98rem',
    color: theme.palette.text.primary,
    '&:hover': {
      color: theme.palette.primary.main,
    },
  },
  dateText: {
    fontSize: '0.78rem',
    color: theme.palette.text.secondary,
  },
  cardContent: {
    padding: theme.spacing(1, 2.5, 2),
  },
  text: {
    fontSize: '0.98rem',
    lineHeight: 1.6,
    color: '#1e293b',
    whiteSpace: 'pre-wrap',
  },
  photoWrap: {
    marginTop: theme.spacing(2),
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: '#f1f5f9',
    border: '1px solid #e2e8f0',
  },
  media: {
    width: '100%',
    maxHeight: 460,
    objectFit: 'cover',
    display: 'block',
  },
  actions: {
    padding: theme.spacing(1, 2),
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(1),
  },
  actionBtn: {
    borderRadius: 10,
    padding: '6px 12px',
    color: '#64748b',
    fontWeight: 600,
    fontSize: '0.875rem',
    '&:hover': {
      backgroundColor: '#f8fafc',
    },
  },
  likedBtn: {
    borderRadius: 10,
    padding: '6px 12px',
    color: theme.palette.secondary.main,
    backgroundColor: 'rgba(244, 63, 94, 0.08)',
    fontWeight: 600,
    fontSize: '0.875rem',
    '&:hover': {
      backgroundColor: 'rgba(244, 63, 94, 0.14)',
    },
  },
  deleteBtn: {
    color: '#94a3b8',
    '&:hover': {
      color: theme.palette.error.main,
      backgroundColor: 'rgba(244, 63, 94, 0.08)',
    },
  },
}))

export default function Post(props) {
  const classes = useStyles()
  const jwt = auth.isAuthenticated()
  const checkLike = (likes) => {
    return jwt && jwt.user ? likes.indexOf(jwt.user._id) !== -1 : false
  }

  const [values, setValues] = useState({
    like: checkLike(props.post.likes),
    likes: props.post.likes.length,
    comments: props.post.comments,
  })

  const clickLike = () => {
    let callApi = values.like ? unlike : like
    callApi(
      { userId: jwt.user._id },
      { t: jwt.token },
      props.post._id
    ).then((data) => {
      if (data && data.error) {
        console.log(data.error)
      } else if (data) {
        setValues((prev) => ({
          ...prev,
          like: !prev.like,
          likes: data.likes.length,
        }))
      }
    })
  }

  const updateComments = (comments) => {
    setValues((prev) => ({ ...prev, comments: comments }))
  }

  const deletePost = () => {
    remove(
      { postId: props.post._id },
      { t: jwt.token }
    ).then((data) => {
      if (data && data.error) {
        console.log(data.error)
      } else {
        props.onRemove(props.post)
      }
    })
  }

  return (
    <Card className={classes.card}>
      <CardHeader
        avatar={
          <Link to={'/user/' + props.post.postedBy._id}>
            <Avatar src={apiUrl('/api/users/photo/' + props.post.postedBy._id)} />
          </Link>
        }
        action={
          jwt &&
          jwt.user &&
          props.post.postedBy._id === jwt.user._id && (
            <IconButton onClick={deletePost} className={classes.deleteBtn} aria-label="Delete post">
              <DeleteOutlineRoundedIcon />
            </IconButton>
          )
        }
        title={
          <Link to={'/user/' + props.post.postedBy._id} className={classes.authorLink}>
            {props.post.postedBy.name}
          </Link>
        }
        subheader={
          <span className={classes.dateText}>
            {new Date(props.post.created).toLocaleDateString(undefined, {
              month: 'short',
              day: 'numeric',
              year: 'numeric',
            })}
          </span>
        }
        className={classes.cardHeader}
      />

      <CardContent className={classes.cardContent}>
        <Typography component="p" className={classes.text}>
          {props.post.text}
        </Typography>
        {props.post.photo && (
          <div className={classes.photoWrap}>
            <img
              className={classes.media}
              src={apiUrl('/api/posts/photo/' + props.post._id)}
              alt="Post attachment"
            />
          </div>
        )}
      </CardContent>

      <Divider />
      <CardActions className={classes.actions}>
        <Button
          onClick={clickLike}
          className={values.like ? classes.likedBtn : classes.actionBtn}
          startIcon={values.like ? <FavoriteRoundedIcon /> : <FavoriteBorderRoundedIcon />}
        >
          {values.likes} {values.likes === 1 ? 'Like' : 'Likes'}
        </Button>

        <Button
          className={classes.actionBtn}
          startIcon={<ChatBubbleOutlineRoundedIcon />}
        >
          {values.comments.length} {values.comments.length === 1 ? 'Comment' : 'Comments'}
        </Button>
      </CardActions>
      <Divider />

      <Comments
        postId={props.post._id}
        comments={values.comments}
        updateComments={updateComments}
      />
    </Card>
  )
}

Post.propTypes = {
  post: PropTypes.object.isRequired,
  onRemove: PropTypes.func.isRequired,
}
