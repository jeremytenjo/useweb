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
        src='https://s3-alpha-sig.figma.com/img/6f4a/6777/04a70c81280e6534e9f16c6951a7d9d9?Expires=1670198400&Signature=UA4kTNeb5wil~G8storrPy3f3VbRuof4M-WlJ6zCwYL1ZQoORxmGANZPtu4scqS~iqs2b8f5zgLGJNdvLhGLlzWxFzNt8WLCeSluK--lLFrCt8-AuIHDbljisQ55SJaYkgm85VBbiWzJYuxyZ8CgOUvRKxD8KOEvJa5pEDoCU9Em7b0r7dKHdkfBHr0NpJRcKjNXfDFXb34nrvc3kz~jxk0yyHIbAZX6ewQXAJkRJIlEM6XN9fZQ6kgMb-HBptO9C1re-ej0DbkQirkrzf-ipkLpBY2oXJg~BfD5WW~ADReYhhX7BHOTE4PYWHRvl5fQPK78lVer2uOAAbh3Gf5NYw__&Key-Pair-Id=APKAINTVSUGEWH5XD5UA'
        width={740}
        height={571}
        alt='Image'
        unoptimized
      />
    </Box>
  )
}
