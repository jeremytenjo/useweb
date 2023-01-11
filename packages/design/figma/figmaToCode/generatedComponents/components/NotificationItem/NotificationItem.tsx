import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebAvatar from '@useweb/ui/Avatar'

import Content from './containers/Content/Content'

export type NotificationItemProps = any

export default function NotificationItem() {
  return (
    <Wrapper>
      <UsewebAvatar
        src={'https://via.placeholder.com/100'}
        alt='avatar'
        sx={{ width: '48px', height: '48px' }}
      />
      <Content />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='NotificationItem'
      sx={{
        display: 'grid',
        width: '337px',
        height: '174px',
        backgroundColor: 'rgba(255, 255, 255, 1)',
        borderWidth: '1px',
        borderBottom: '1px solid rgba(231, 231, 231, 1)',
        borderBottomStyle: 'solid',
        gridAutoFlow: 'column',
        gridGap: '15px',
        paddingLeft: '15px',
        paddingTop: '0px',
        paddingBottom: '0px',
        paddingRight: '15px',
      }}
    >
      {children}
    </Box>
  )
}
