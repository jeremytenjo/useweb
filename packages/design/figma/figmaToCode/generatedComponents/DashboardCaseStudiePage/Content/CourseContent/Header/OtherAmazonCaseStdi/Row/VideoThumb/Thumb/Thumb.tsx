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
        height: '243px',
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
          width: '320px',
          height: '242px',
          color: 'rgba(217, 217, 217, 1)',
          backgroundColor: 'rgba(217, 217, 217, 1)',
        },
      }}
    >
      <UsewebImage
        src='https://s3-alpha-sig.figma.com/img/fa08/f54b/d6e42f03ccee8422b2a0cd3b5b8677e8?Expires=1669593600&Signature=GGLV9byEAOZgha2dUTwCTmIhRGglwP1O8gX3ad3adKfM5GMzcszwQy4W64D6wG7F9SCRKVVeNB~r-V1k4acUsCR-Im7Qo05BqQy7w3-f1ilcI6GSfLiuewcYyaAghk~FRAkr20GImQJTspzo3AEmTGNO4VMG9MjFy58dgRv6HmsLpQXP~OU5jK-OpUcbcCEMZaxJ5IKIzoemGXS1ucRPd1~sbzTg5MKosHR0BgHdNtlfygNIsgFU2It9NVZs9FMzlE9QGMxuaX4618dtrDOfaSMWgC9RT7KjNbNfjbjkwYk0Q5g2m0Qj1zBChyZcvAvK8jFX6H8WxSIIfAp4gwvISA__&Key-Pair-Id=APKAINTVSUGEWH5XD5UA'
        width={320}
        height={242}
        alt='Background'
        unoptimized
      />
    </Box>
  )
}
