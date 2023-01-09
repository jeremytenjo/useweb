import React from 'react'
import UsewebLink from '@useweb/ui/Link'

import NotificationsIcon from '../../../../icons/Notifications/Notifications'

export type NotificatonsLinkProps = any

export default function NotificatonsLink() {
  return (
    <Wrapper>
      <NotificationsIcon sx={{ width: '14px', height: '15px' }} viewBox='0 0 14 15' />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebLink
      data-id='NotificatonsLink'
      sx={{
        display: 'grid',
        width: '34px',
        height: '35px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '10px',
        paddingLeft: '10px',
        paddingRight: '10px',
        paddingTop: '10px',
        paddingBottom: '10px',
      }}
      href='/notificatons '
    >
      {children}
    </UsewebLink>
  )
}
