import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebImage from '@useweb/ui/Image'

import Info from './containers/Info/Info'

export default function AboutHero() {
  return (
    <Wrapper>
      <Image />
      <Info />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='AboutHero'
      sx={{
        display: 'grid',
        width: '1306px',
        height: '571px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '46px',
        alignItems: 'center',
        alignContent: 'center',
      }}
    >
      {children}
    </Box>
  )
}

const Image = () => {
  return (
    <Box
      data-id='Image'
      sx={{
        '& img': { width: '740px', height: '571px' },
      }}
    >
      <UsewebImage
        src='https://s3-alpha-sig.figma.com/img/6f4a/6777/04a70c81280e6534e9f16c6951a7d9d9?Expires=1672617600&Signature=VrrA9S9cOPNBFEx4yjc3Vw9c1S9-h6EwaqOs~hywFdGgK2AWcv7pH7kHScXqEa8xzbQIBR009iWMkFcV4g4ybxJYx-X909J1sJI1x6UD8DYb550rU-U1BKEjVayH5NtvBz0Lxj7JwzRAfdeRi4~bADD8toj3M08FSEEkWTLnv2bWpXrzCqkVk0sxQkjvXsk5G8LRsbMBOgEAUcWxi1xoQ1A2CvCFZtJV-oRFWWKF3x7jT6S29~BlJs22e-29wUNkLk7hzNu6gGN0R3xdOiQI8BkpjaSiz77JOdDVmB2YDXJyVvTPc9pL5Zo0273fLPd8LUwMwt9w-ioNMNLNhRiXMA__&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4'
        width={740}
        height={571}
        alt='Image'
        unoptimized
      />
    </Box>
  )
}
