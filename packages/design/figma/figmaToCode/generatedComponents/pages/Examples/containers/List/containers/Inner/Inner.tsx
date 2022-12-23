import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebImage from '@useweb/ui/Image'

import Navigation from './containers/Navigation/Navigation'

export default function Inner() {
  return (
    <Wrapper>
      <Logo />
      <Navigation />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Inner'
      sx={{
        display: 'grid',
        width: '1440px',
        height: '50px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        alignItems: 'center',
        alignContent: 'center',
        justifyContent: 'space-between',
        paddingLeft: '120px',
        paddingTop: '0px',
        paddingBottom: '0px',
        paddingRight: '120px',
      }}
    >
      {children}
    </Box>
  )
}

const Logo = () => {
  return (
    <Box
      data-id='Logo'
      sx={{
        '& img': { width: '196px', height: '47px' },
      }}
    >
      <UsewebImage
        src='https://s3-alpha-sig.figma.com/img/6b53/93e5/44f86623c933b86ba15328d454fc7c2d?Expires=1672617600&Signature=gyT41BGMghyuaXJk059~RZaeTBE6DLoJTSjKqe~ZWQqTAbRdidz45bCyjIJppRwK9hhFAJP5n8agHUiK0mYXiE4SPebbAYVLJZdS3P0Yoxd6M8~OXt5k9bNC~FMwUhH7Wwu8GrqoHUCVHMhKouvEAGBhj1PxgqjzKNFjjkQbRhulmv2zL0SQdJmkQM7o-pwrlzD91GQgYkapLyrwn4L6WiqZPCYHiRNsdQtMhR~tUwAeIBoFByN3lS3HBL89-K0zkr4EsPKuhBseoU~8~JUbNicQqASjr9rXPw0hkQw10zBCIlJ5yDtabIGR4zT1t2MYXrUvibTllIQtqs9urBQ7Ww__&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4'
        width={196}
        height={47}
        alt='Logo'
        unoptimized
      />
    </Box>
  )
}
