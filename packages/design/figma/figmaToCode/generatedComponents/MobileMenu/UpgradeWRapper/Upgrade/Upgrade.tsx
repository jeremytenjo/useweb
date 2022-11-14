import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'
import UsewebImage from '@useweb/ui/Image'

import Button from './Button/Button'

export default function Upgrade() {
  return (
    <Wrapper>
      <UpgradeToProAndUnlocText />
      <Button />
      <Rocket />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Upgrade'
      sx={{
        display: 'grid',
        position: 'relative',
        overflow: 'hidden',
        width: '100%',
        height: '139px',
        background:
          'linear-gradient(0deg, rgba(63, 148, 255, 1) 0%, rgba(0, 95, 237, 1) 100%)',
        borderRadius: '5.8113203048706055px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '25px',
        justifyContent: 'center',
        alignContent: 'start',
        paddingTop: '16px',
        paddingBottom: '16px',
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
        lineHeight: '23px',
        textAlign: 'center',
      }}
    />
  )
}

const Rocket = () => {
  return (
    <Box
      data-id='Rocket'
      sx={{
        '& img': {
          width: '164.21px',
          height: '164.21px',
          position: 'absolute',
          left: '182px',
          top: '-93.818359375px',
        },
      }}
    >
      <UsewebImage
        src='https://s3-alpha-sig.figma.com/img/e64a/e01c/ff85360da3ed2e89436f84c5742d4a13?Expires=1669593600&Signature=UxKwF8epCcqPAMmp9XESAh-sRSUKUJ44N0tSJMW7QEtRBNKLHemYsYj0UdrGroJ8Ha8A3GmcPGKgzfgJo0lwLA~-CFGkmY5UM5dhD6a5vjWslY1seD0aEBIUMeHLR9sH0gxQNpVXzsGxxEjJXl2UP5FuZXChlxlXqFFRtN7qMKc7iCgfufLhcRiIOG8bKnf76yqFRcSJASaQWBc7oErlxdG4wPLXtu0x0N0MyVIttHQruCNvPHyt-5yx8pS42boD7qym0S75YoZDuKePjO8YYRDoUrrfBxtwHHZQdnxnV32CN0LcM~PCxGG9VPpr0j94bm7RhtwOca~oDpteREWFCQ__&Key-Pair-Id=APKAINTVSUGEWH5XD5UA'
        width={164.21}
        height={164.21}
        alt='Rocket'
        unoptimized
      />
    </Box>
  )
}
