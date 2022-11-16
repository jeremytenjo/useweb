import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebImage from '@useweb/ui/Image'

import PlayButtonVideoIcon from '../../../../../../../icons/PlayButtonVideo/PlayButtonVideo'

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
        src='https://s3-alpha-sig.figma.com/img/798c/d22a/d24267d6ced85793a61bce3c16029be7?Expires=1669593600&Signature=bhviYDm1Fqh~eakE66OW6Tgy8e9aRio8mjn8LLdT~on8VNWhuyGpFLF541NGfSaXeoQgweKbj9a-UJB6xwsTQxYOuoLyVsebUhRofHgltZRINgTgvYQjHif4VIlmTlz-YHJHyh7oCciY8zfp3BvEvjMGjKTyt2M9UDxjLVTbINTXG5BFvfe9dEQIsoFbRWtDiLxbdXLXIv6six4crZaKmsCc3jlJSDQP7tilK0Hqua6gQNDyVPwsQGdcc5wGm7oTWsRCdJqsWy4n5LMx3vad80pRiafw0EF-R6qwtvFxu5ino6j3M4x5Jx83IKhjEtWujbedqHoIijeVIJ8tkT3TkQ__&Key-Pair-Id=APKAINTVSUGEWH5XD5UA'
        width={592}
        height={444.5}
        alt='Videoplacholder'
        unoptimized
      />
    </Box>
  )
}
