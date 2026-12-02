import React, { useState } from 'react'
import PropTypes from 'prop-types'
import Tabs from '@material-ui/core/Tabs'
import Tab from '@material-ui/core/Tab'
import Box from '@material-ui/core/Box'
import Divider from '@material-ui/core/Divider'
import FollowGrid from './../user/FollowGrid'
import PostList from './../post/PostList'

export default function ProfileTabs(props) {
  const [tab, setTab] = useState(0)

  const handleTabChange = (event, value) => {
    setTab(value)
  }

  return (
    <div>
      <Tabs
        value={tab}
        onChange={handleTabChange}
        indicatorColor="primary"
        textColor="primary"
        variant="fullWidth"
      >
        <Tab label={`Posts (${props.posts.length})`} />
        <Tab label={`Following (${props.user.following ? props.user.following.length : 0})`} />
        <Tab label={`Followers (${props.user.followers ? props.user.followers.length : 0})`} />
      </Tabs>
      <Divider />
      <Box p={2.5}>
        {tab === 0 && <PostList removeUpdate={props.removePostUpdate} posts={props.posts} />}
        {tab === 1 && <FollowGrid people={props.user.following || []} />}
        {tab === 2 && <FollowGrid people={props.user.followers || []} />}
      </Box>
    </div>
  )
}

ProfileTabs.propTypes = {
  user: PropTypes.object.isRequired,
  removePostUpdate: PropTypes.func.isRequired,
  posts: PropTypes.array.isRequired,
}
