import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebImage from '@useweb/ui/Image'

import PlayButtonVideoIcon from '../../../../../../icons/PlayButtonVideo/PlayButtonVideo'

export default function IntroVideo() {
  return (
    <Wrapper>
      <Videoplacholder />
      <PlayButtonVideoIcon
        sx={{
          width: '68px',
          height: '68px',
          position: 'absolute',
          left: '262px',
          top: '188px',
        }}
        viewBox='0 0 68 68'
      />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='IntroVideo'
      sx={{
        display: 'grid',
        position: 'relative',
        overflow: 'hidden',
        width: '592px',
        height: '444.5px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        justifyContent: 'center',
        alignContent: 'start',
      }}
    >
      {children}
    </Box>
  )
}

const Videoplacholder = () => {
  return (
    <Box
      data-id='Videoplacholder'
      sx={{
        '& img': { width: '592px', height: '444.5px', borderRadius: '16px' },
      }}
    >
      <UsewebImage
        src='https://s3-alpha-sig.figma.com/img/798c/d22a/d24267d6ced85793a61bce3c16029be7?Expires=1672617600&Signature=j6p9krkPmMljCaGd-vow31jmgf5IP-zpcQnLoixpkQx7CyKCnOsw0LvJgGhNNrfUeJbeg1jMZXOnbIw5Rxzw8PUov18fbMH4I15gYHS0YRxei-Xhto0mp-QwN2C64whCyHVULQDv7CkjKzb0tMb7hsxji0snTm1RdyJsfoOIp~BKNvzmG971llZ4RFTn2dDSXsLAjWg-t1ZDoGYZ5Zytwoz9cdYHGi2II1UgrCvR7q0SOQ8ElyrA9NhZGkltIJP1omjNHnN~TakI~iVj2-hK9EqVAuDk5IUEy9q-OqTt3laBVf3H5Hud~rVOYZvfXV1LHbCBVVZKFqSanEFeUI~uYg__&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4'
        width={592}
        height={444.5}
        alt='Videoplacholder'
        unoptimized
      />
    </Box>
  )
}
