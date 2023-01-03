import React from 'react'
import UsewebLink from '@useweb/ui/Link'

import NotificationsIcon from '../../../../icons/Notifications/Notifications'

export default function NotificatonsLink() {
  return (
    <Wrapper>
      <NotificationsIcon sx={{}} viewBox='0 0 14 15' />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebLink data-id='NotificatonsLink' sx={{}} href='/notificatons '>
      {children}
    </UsewebLink>
  )
}
