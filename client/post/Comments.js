import React, { useState } from 'react'
import auth from './../auth/auth-helper'
import { apiUrl } from './../config'
import TextField from '@material-ui/core/TextField'
import Avatar from '@material-ui/core/Avatar'
import IconButton from '@material-ui/core/IconButton'
import DeleteOutlineRoundedIcon from '@material-ui/icons/DeleteOutlineRounded'
import SendRoundedIcon from '@material-ui/icons/SendRounded'
import PropTypes from 'prop-types'
import { makeStyles } from '@material-ui/core/styles'
import { comment, uncomment } from './api-post.js'
import { Link } from 'react-router-dom'

const useStyles = makeStyles((theme) => ({
  root: {
    backgroundColor: '#f8fafc',
    padding: theme.spacing(1.5, 2.5, 2),
  },
  inputRow: {
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(1.5),
    marginBottom: theme.spacing(1),
  },
  smallAvatar: {
    width: 32,
    height: 32,
  },
  commentField: {
    flex: 1,
    '& .MuiOutlinedInput-root': {
      borderRadius: 20,
      backgroundColor: '#ffffff',
      fontSize: '0.9rem',
      '& fieldset': {
        borderColor: '#e2e8f0',
      },
    },
  },
  commentItem: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: theme.spacing(1.5),
    marginTop: theme.spacing(1.5),
  },
  commentBubble: {
    flex: 1,
    backgroundColor: '#ffffff',
    border: '1px solid #e2e8f0',
    borderRadius: 12,
    padding: theme.spacing(1, 1.5),
  },
  commentHeader: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 2,
  },
  commentAuthor: {
    fontWeight: 700,
    fontSize: '0.85rem',
    color: theme.palette.text.primary,
    '&:hover': {
      color: theme.palette.primary.main,
    },
  },
  commentBody: {
    fontSize: '0.9rem',
    color: '#334155',
    margin: 0,
    lineHeight: 1.45,
  },
  commentMeta: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    marginTop: 4,
    fontSize: '0.75rem',
    color: '#94a3b8',
  },
  deleteBtn: {
    padding: 2,
    color: '#94a3b8',
    '&:hover': {
      color: theme.palette.error.main,
    },
  },
}))

export default function Comments(props) {
  const classes = useStyles()
  const [text, setText] = useState('')
  const jwt = auth.isAuthenticated()

  const handleChange = (event) => {
    setText(event.target.value)
  }

  const submitComment = () => {
    if (!text.trim()) return
    comment(
      { userId: jwt.user._id },
      { t: jwt.token },
      props.postId,
      { text: text.trim() }
    ).then((data) => {
      if (data && data.error) {
        console.log(data.error)
      } else if (data) {
        setText('')
        props.updateComments(data.comments)
      }
    })
  }

  const addComment = (event) => {
    if (event.keyCode === 13 && !event.shiftKey && event.target.value.trim()) {
      event.preventDefault()
      submitComment()
    }
  }

  const deleteComment = (commentItem) => () => {
    uncomment(
      { userId: jwt.user._id },
      { t: jwt.token },
      props.postId,
      commentItem
    ).then((data) => {
      if (data && data.error) {
        console.log(data.error)
      } else if (data) {
        props.updateComments(data.comments)
      }
    })
  }

  return (
    <div className={classes.root}>
      {jwt && jwt.user && (
        <div className={classes.inputRow}>
          <Avatar
            className={classes.smallAvatar}
            src={apiUrl('/api/users/photo/' + jwt.user._id)}
          />
          <TextField
            onKeyDown={addComment}
            value={text}
            onChange={handleChange}
            placeholder="Write a comment..."
            variant="outlined"
            size="small"
            className={classes.commentField}
          />
          <IconButton
            color="primary"
            size="small"
            disabled={!text.trim()}
            onClick={submitComment}
            aria-label="Send comment"
          >
            <SendRoundedIcon fontSize="small" />
          </IconButton>
        </div>
      )}

      {props.comments.map((item, i) => (
        <div className={classes.commentItem} key={item._id || i}>
          <Link to={'/user/' + item.postedBy._id}>
            <Avatar
              className={classes.smallAvatar}
              src={apiUrl('/api/users/photo/' + item.postedBy._id)}
            />
          </Link>
          <div className={classes.commentBubble}>
            <div className={classes.commentHeader}>
              <Link to={'/user/' + item.postedBy._id} className={classes.commentAuthor}>
                {item.postedBy.name}
              </Link>
              {jwt && jwt.user && jwt.user._id === item.postedBy._id && (
                <IconButton
                  onClick={deleteComment(item)}
                  className={classes.deleteBtn}
                  size="small"
                  aria-label="Delete comment"
                >
                  <DeleteOutlineRoundedIcon style={{ fontSize: 16 }} />
                </IconButton>
              )}
            </div>
            <p className={classes.commentBody}>{item.text}</p>
            <div className={classes.commentMeta}>
              <span>
                {new Date(item.created).toLocaleDateString(undefined, {
                  month: 'short',
                  day: 'numeric',
                })}
              </span>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

Comments.propTypes = {
  postId: PropTypes.string.isRequired,
  comments: PropTypes.array.isRequired,
  updateComments: PropTypes.func.isRequired,
}
