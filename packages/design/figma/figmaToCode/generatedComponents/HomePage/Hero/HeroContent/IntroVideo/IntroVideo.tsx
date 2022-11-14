import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebImage from '@useweb/ui/Image'

import PlayButton from './PlayButton/PlayButton'

export default function IntroVideo() {
  return (
    <Wrapper>
      <Image />
      <PlayButton />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='IntroVideo'
      sx={{
        display: 'grid',
        width: '592px',
        height: '444.5px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(0, 0, 0, 0)',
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
        '& img': {
          width: '592px',
          height: '444.5px',
          color: 'rgba(72, 145, 255, 1)',
          backgroundColor: 'rgba(72, 145, 255, 1)',
          borderRadius: '16px',
        },
      }}
    >
      <UsewebImage
        src='https://s3-alpha-sig.figma.com/img/798c/d22a/d24267d6ced85793a61bce3c16029be7?Expires=1669593600&Signature=bhviYDm1Fqh~eakE66OW6Tgy8e9aRio8mjn8LLdT~on8VNWhuyGpFLF541NGfSaXeoQgweKbj9a-UJB6xwsTQxYOuoLyVsebUhRofHgltZRINgTgvYQjHif4VIlmTlz-YHJHyh7oCciY8zfp3BvEvjMGjKTyt2M9UDxjLVTbINTXG5BFvfe9dEQIsoFbRWtDiLxbdXLXIv6six4crZaKmsCc3jlJSDQP7tilK0Hqua6gQNDyVPwsQGdcc5wGm7oTWsRCdJqsWy4n5LMx3vad80pRiafw0EF-R6qwtvFxu5ino6j3M4x5Jx83IKhjEtWujbedqHoIijeVIJ8tkT3TkQ__&Key-Pair-Id=APKAINTVSUGEWH5XD5UA'
        width={592}
        height={444.5}
        alt='Image'
        unoptimized
      />
    </Box>
  )
}
