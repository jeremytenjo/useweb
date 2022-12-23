import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebImage from '@useweb/ui/Image'

export default function Logo() {
  return (
    <Wrapper>
      <Splitbrickacademynew_2 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Logo'
      sx={{
        display: 'grid',
        width: '202px',
        height: '48px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
      }}
    >
      {children}
    </Box>
  )
}

const Splitbrickacademynew_2 = () => {
  return (
    <Box
      data-id='Splitbrickacademynew_2'
      sx={{
        '& img': { width: '202px', height: '48px' },
      }}
    >
      <UsewebImage
        src='https://s3-alpha-sig.figma.com/img/6b53/93e5/44f86623c933b86ba15328d454fc7c2d?Expires=1672617600&Signature=gyT41BGMghyuaXJk059~RZaeTBE6DLoJTSjKqe~ZWQqTAbRdidz45bCyjIJppRwK9hhFAJP5n8agHUiK0mYXiE4SPebbAYVLJZdS3P0Yoxd6M8~OXt5k9bNC~FMwUhH7Wwu8GrqoHUCVHMhKouvEAGBhj1PxgqjzKNFjjkQbRhulmv2zL0SQdJmkQM7o-pwrlzD91GQgYkapLyrwn4L6WiqZPCYHiRNsdQtMhR~tUwAeIBoFByN3lS3HBL89-K0zkr4EsPKuhBseoU~8~JUbNicQqASjr9rXPw0hkQw10zBCIlJ5yDtabIGR4zT1t2MYXrUvibTllIQtqs9urBQ7Ww__&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4'
        width={202}
        height={48}
        alt='Splitbrickacademynew_2'
        unoptimized
      />
    </Box>
  )
}
