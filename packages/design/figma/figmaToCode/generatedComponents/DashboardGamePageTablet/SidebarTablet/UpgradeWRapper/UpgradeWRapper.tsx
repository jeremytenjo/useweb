import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebImage from '@useweb/ui/Image'

import Button from './Button/Button'

export default function UpgradeWRapper() {
  return (
    <Wrapper>
      <Button />
      <Image3 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='UpgradeWRapper'
      sx={{
        display: 'grid',
        position: 'relative',
        overflow: 'hidden',
        width: '84px',
        height: '173px',
        borderRadius: '10px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        justifyContent: 'center',
        alignContent: 'start',
        paddingLeft: '20px',
        paddingRight: '20px',
      }}
    >
      {children}
    </Box>
  )
}

const Image3 = () => {
  return (
    <Box
      data-id='Image3'
      sx={{
        '& img': {
          width: '87.88px',
          height: '87.88px',
          position: 'absolute',
          left: '0px',
          top: '-44.4541015625px',
        },
      }}
    >
      <UsewebImage
        src='https://s3-alpha-sig.figma.com/img/e64a/e01c/ff85360da3ed2e89436f84c5742d4a13?Expires=1669593600&Signature=UxKwF8epCcqPAMmp9XESAh-sRSUKUJ44N0tSJMW7QEtRBNKLHemYsYj0UdrGroJ8Ha8A3GmcPGKgzfgJo0lwLA~-CFGkmY5UM5dhD6a5vjWslY1seD0aEBIUMeHLR9sH0gxQNpVXzsGxxEjJXl2UP5FuZXChlxlXqFFRtN7qMKc7iCgfufLhcRiIOG8bKnf76yqFRcSJASaQWBc7oErlxdG4wPLXtu0x0N0MyVIttHQruCNvPHyt-5yx8pS42boD7qym0S75YoZDuKePjO8YYRDoUrrfBxtwHHZQdnxnV32CN0LcM~PCxGG9VPpr0j94bm7RhtwOca~oDpteREWFCQ__&Key-Pair-Id=APKAINTVSUGEWH5XD5UA'
        width={87.88}
        height={87.88}
        alt='Image3'
        unoptimized
      />
    </Box>
  )
}
