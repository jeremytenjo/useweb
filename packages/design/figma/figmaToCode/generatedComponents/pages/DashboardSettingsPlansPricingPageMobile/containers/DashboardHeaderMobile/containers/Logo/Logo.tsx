import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebImage from '@useweb/ui/Image'

export default function Logo() {
  return (
    <Wrapper>
      <Logo0 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Logo'
      sx={{
        display: 'grid',
        width: '145px',
        height: '34.34px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(0, 0, 0, 0)',
      }}
    >
      {children}
    </Box>
  )
}

const Logo0 = () => {
  return (
    <Box
      data-id='Logo0'
      sx={{
        '& img': { width: '145px', height: '34.34px' },
      }}
    >
      <UsewebImage
        src='https://s3-alpha-sig.figma.com/img/6b53/93e5/44f86623c933b86ba15328d454fc7c2d?Expires=1672617600&Signature=gyT41BGMghyuaXJk059~RZaeTBE6DLoJTSjKqe~ZWQqTAbRdidz45bCyjIJppRwK9hhFAJP5n8agHUiK0mYXiE4SPebbAYVLJZdS3P0Yoxd6M8~OXt5k9bNC~FMwUhH7Wwu8GrqoHUCVHMhKouvEAGBhj1PxgqjzKNFjjkQbRhulmv2zL0SQdJmkQM7o-pwrlzD91GQgYkapLyrwn4L6WiqZPCYHiRNsdQtMhR~tUwAeIBoFByN3lS3HBL89-K0zkr4EsPKuhBseoU~8~JUbNicQqASjr9rXPw0hkQw10zBCIlJ5yDtabIGR4zT1t2MYXrUvibTllIQtqs9urBQ7Ww__&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4'
        width={145}
        height={34.34}
        alt='Logo0'
        unoptimized
      />
    </Box>
  )
}
