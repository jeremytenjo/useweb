import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebImage from '@useweb/ui/Image'

import Content from './containers/Content/Content'

export type NotificationItemProps = any

export default function NotificationItem() {
  return (
    <Wrapper>
      <NotificationItemImage />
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

const NotificationItemImage = () => {
  return (
    <Box
      data-id='NotificationItemImage'
      sx={{
        '& img': { width: '48px', height: '48px' },
      }}
    >
      <UsewebImage
        src='https://s3-alpha-sig.figma.com/img/bdc6/302c/e3c64b2178cd1caf1cf99021b822f3b0?Expires=1674432000&Signature=RC~8jqbr543LmGyxsl7TofwBx5fFAJ7eCpnkDe1AF31N4kWTn3kBCqqhoDAaO46LnQ9Pztm5dz0FaGfNpfvNnvZbS3T8BP3~nzOaE0B7O444zMY7fsiJAacRVOTVjR45yyxHdWAwIgTT5~3IlNHyoeY5CxISvbbXEBHWgJCbQreC6BdjFFq~JvgCX7pqnWGU2fa~j-Rq5Y8ZO2vGp7cqDBGqAZr4ZJhp-CcUn4VeW5VfbGo8VZkAYa5cUgAkbd4IXA6vA5IJeaTNw2YmXozaIuCFW1Q0x~B1YMQLMGulVOnj8F0TFd-rIyyORqcpZJ~x8pfThkQPPj1O0mjlFovSzw__&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4'
        width={48}
        height={48}
        alt='NotificationItemImage'
        unoptimized
      />
    </Box>
  )
}
