import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebImage from '@useweb/ui/Image'

import Title from './Title/Title'

export default function Thumb() {
  return (
    <Wrapper>
      <Background />
      <Title />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Thumb'
      sx={{
        display: 'grid',
        width: '100%',
        height: '228.71px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
      }}
    >
      {children}
    </Box>
  )
}

const Background = () => {
  return (
    <Box
      data-id='Background'
      sx={{
        '& img': {
          width: '301.18px',
          height: '227.77px',
          color: 'rgba(217, 217, 217, 1)',
          backgroundColor: 'rgba(217, 217, 217, 1)',
        },
      }}
    >
      <UsewebImage
        src='https://s3-alpha-sig.figma.com/img/f31b/a31a/55040e1343fb672735bf757712486dc1?Expires=1669593600&Signature=heA4Km0J7lY~deWZ8W8MYept0Y277WijSPveKnSCcw9butWE5MsY~rzM5gYG53OAYU4jSTccIrUBXhPBnA6sfFtISkBkWSHUKX~3FGe503mXYeFwuzf6hsnZ92yPiBzh0zAecnQX2hH01ITVIOR~EKdLJ2ZUi~0FMKrKyJI7IB-NnAdAqkMcRUBfvXK1z4AbFmu9YBw4BFkxWyspHPD6qt-gPzUnzXIXEGm6sUm-~2xgnsIM3HxyjFzgCibaRsjNWVgdaGxXYRchDrHHXa7F7E8vzzF-s8GE1uig~tNRjN3GKw4VBrlozc15F1jitt3I8q0GlFViwRkv3gLZBLQIjg__&Key-Pair-Id=APKAINTVSUGEWH5XD5UA'
        width={301.18}
        height={227.77}
        alt='Background'
        unoptimized
      />
    </Box>
  )
}
