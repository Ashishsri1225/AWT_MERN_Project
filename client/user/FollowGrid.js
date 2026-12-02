import React from 'react'
import { makeStyles } from '@material-ui/core/styles'
import PropTypes from 'prop-types'
import Avatar from '@material-ui/core/Avatar'
import Typography from '@material-ui/core/Typography'
import { Link } from 'react-router-dom'
import { apiUrl } from './../config'

const useStyles = makeStyles((theme) => ({
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(120px, 1fr))',
    gap: theme.spacing(2),
    paddingTop: theme.spacing(1),
  },
  personCard: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    padding: theme.spacing(2, 1),
    borderRadius: 12,
    border: '1px solid #e2e8f0',
    backgroundColor: '#f8fafc',
    transition: 'all 0.15s ease',
    '&:hover': {
      backgroundColor: '#ffffff',
      borderColor: theme.palette.primary.light,
      transform: 'translateY(-2px)',
    },
  },
  bigAvatar: {
    width: 56,
    height: 56,
    marginBottom: theme.spacing(1),
  },
  tileText: {
    fontWeight: 600,
    fontSize: '0.88rem',
    color: theme.palette.text.primary,
    textAlign: 'center',
  },
  emptyText: {
    textAlign: 'center',
    padding: theme.spacing(3),
    color: theme.palette.text.secondary,
  },
}))

export default function FollowGrid(props) {
  const classes = useStyles()

  if (!props.people || props.people.length === 0) {
    return (
      <Typography variant="body2" className={classes.emptyText}>
        No users to show here yet.
      </Typography>
    )
  }

  return (
    <div className={classes.grid}>
      {props.people.map((person, i) => (
        <Link to={'/user/' + person._id} key={person._id || i} className={classes.personCard}>
          <Avatar src={apiUrl('/api/users/photo/' + person._id)} className={classes.bigAvatar} />
          <Typography className={classes.tileText}>{person.name}</Typography>
        </Link>
      ))}
    </div>
  )
}

FollowGrid.propTypes = {
  people: PropTypes.array.isRequired,
}
