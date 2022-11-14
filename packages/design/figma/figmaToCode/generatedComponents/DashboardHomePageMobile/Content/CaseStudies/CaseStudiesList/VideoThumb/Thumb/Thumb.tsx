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
        src='https://s3-alpha-sig.figma.com/img/28ee/9af2/200fe46e38eceb53378bd7f359b1f4e3?Expires=1669593600&Signature=faopJrKc9CUiPvbdEXcmKRCjTOADBS2LwVdsf7TlIaBPtXfr55uxyhrxpIwR1LbVE-oP5DxqOl8BWxpNSpgRmeCQJU99UPhFvM215wGYwt3uTxOybgl11MeVh-6boDi4-Q~I4UOPKYemIoEFA2~g7TsiiYhtIm-oCKWSFSBIYrxXWakFfn16hU25wmu2seNVwRyxmDGfZFjb2CT4YiAEuSfuw8dI6mITU7I4sJwNQYoEP2pBkxeuHqVahEMM3JV8NfF8Yt0FdCSmFym5D-eXh6IAiUM5c02Jh9TvhvZwv4GFTWg0f9yznKLsjVNaPy-8GrNwD7ig-i9fVea-fMrkpw__&Key-Pair-Id=APKAINTVSUGEWH5XD5UA'
        width={320}
        height={242}
        alt='Background'
        unoptimized
      />
    </Box>
  )
}
