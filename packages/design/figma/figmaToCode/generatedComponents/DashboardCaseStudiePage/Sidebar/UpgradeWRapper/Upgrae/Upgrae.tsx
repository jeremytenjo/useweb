import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'
import UsewebImage from '@useweb/ui/Image'

import Button from './Button/Button'

export default function Upgrae() {
  return (
    <Wrapper>
      <UpgradeToProAndUnlocText />
      <Button />
      <Image3 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Upgrae'
      sx={{
        display: 'grid',
        position: 'relative',
        overflow: 'hidden',
        width: '218px',
        height: '245px',
        background:
          'linear-gradient(0deg, rgba(63, 148, 255, 1) 0%, rgba(0, 95, 237, 1) 100%)',
        borderRadius: '10px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '20px',
        justifyContent: 'center',
        alignContent: 'start',
        paddingLeft: '20px',
        paddingRight: '20px',
        paddingTop: '105px',
        paddingBottom: '20px',
      }}
    >
      {children}
    </Box>
  )
}

const UpgradeToProAndUnlocText = () => {
  return (
    <UsewebText
      text={'Upgrade to Pro and unlock everything'}
      sx={{
        color: 'rgba(255, 255, 255, 1)',
        fontWeight: 400,
        fontSize: 16,
        fontFamily: 'Poppins',
        lineHeight: '24px',
        textAlign: 'center',
      }}
    />
  )
}

const Image3 = () => {
  return (
    <Box
      data-id='Image3'
      sx={{
        '& img': {
          width: '282.57px',
          height: '282.57px',
          position: 'absolute',
          left: '-14.59808349609375px',
          top: '-127.0263671875px',
        },
      }}
    >
      <UsewebImage
        src='https://s3-alpha-sig.figma.com/img/e64a/e01c/ff85360da3ed2e89436f84c5742d4a13?Expires=1669593600&Signature=UxKwF8epCcqPAMmp9XESAh-sRSUKUJ44N0tSJMW7QEtRBNKLHemYsYj0UdrGroJ8Ha8A3GmcPGKgzfgJo0lwLA~-CFGkmY5UM5dhD6a5vjWslY1seD0aEBIUMeHLR9sH0gxQNpVXzsGxxEjJXl2UP5FuZXChlxlXqFFRtN7qMKc7iCgfufLhcRiIOG8bKnf76yqFRcSJASaQWBc7oErlxdG4wPLXtu0x0N0MyVIttHQruCNvPHyt-5yx8pS42boD7qym0S75YoZDuKePjO8YYRDoUrrfBxtwHHZQdnxnV32CN0LcM~PCxGG9VPpr0j94bm7RhtwOca~oDpteREWFCQ__&Key-Pair-Id=APKAINTVSUGEWH5XD5UA'
        width={282.57}
        height={282.57}
        alt='Image3'
        unoptimized
      />
    </Box>
  )
}
