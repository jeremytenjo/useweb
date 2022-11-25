import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebImage from '@useweb/ui/Image'

import FrameWithImage from './containers/FrameWithImage/FrameWithImage'

export default function Rectanges() {
  return (
    <Wrapper>
      <FrameWithImage />
      <ReactangleLinerarGradient />
      <ReactangleImage />
      <RectangleDropShadow />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Rectanges'
      sx={{
        display: 'grid',
        width: '1187px',
        height: '173px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '20px',
      }}
    >
      {children}
    </Box>
  )
}

const ReactangleLinerarGradient = () => {
  return (
    <Box
      data-id='ReactangleLinerarGradient'
      sx={{
        width: '318px',
        height: '143px',
        background:
          'linear-gradient(0deg, rgba(0, 154, 117, 1) 0%, rgba(18, 3, 201, 0.92) 100%)',
      }}
    >
      ReactangleLinerarGradient
    </Box>
  )
}

const ReactangleImage = () => {
  return (
    <Box
      data-id='ReactangleImage'
      sx={{
        '& img': { width: '318px', height: '143px' },
      }}
    >
      <UsewebImage
        src='https://s3-alpha-sig.figma.com/img/0cc3/8b65/7eef3b04ece586b2b549f56c820843ab?Expires=1670198400&Signature=EXJq2cn2kg1plxQUJL5PfFbuNidgZlTcvG3LY5eSEVwXDLTS7gkj26GRhOblpf7INaZ1XpySYBtzrErA5s8CEIUUs1z0ZdgPZzQiVlKv8Kj~4YM6RZyfbKPYTlKpskS206eNjwr9GboYHnmPOzXl5EjDBFlRHOxkDOPcQWXtYOzTvY~jj71s3qS7vnhy~aP4gPlVKSb1Nzy7ug~KNd44BS6-q3bA06VL0HN-KATlOi6dAKLbpl~yprnW730aX4xLCAf9BRXrK0YBl~OLfH0n5sQllWYDTUMaOoI15yGtv8uikYVsCfuA4w7qmrRoSKUoL31fRLSgwnuoXpECfLishQ__&Key-Pair-Id=APKAINTVSUGEWH5XD5UA'
        width={318}
        height={143}
        alt='ReactangleImage'
        unoptimized
      />
    </Box>
  )
}

const RectangleDropShadow = () => {
  return (
    <Box
      data-id='RectangleDropShadow'
      sx={{
        width: '318px',
        height: '143px',
        color: 'rgba(80, 235, 207, 1)',
        backgroundColor: 'rgba(80, 235, 207, 1)',
        boxShadow:
          '0px 0px 22px 2px rgba(238, 162, 48, 0.56),0px 4px 4px 0px rgba(0, 0, 0, 0.25)',
      }}
    >
      RectangleDropShadow
    </Box>
  )
}
