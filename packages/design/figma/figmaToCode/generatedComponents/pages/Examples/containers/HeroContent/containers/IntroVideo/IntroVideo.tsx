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
        src='https://s3-alpha-sig.figma.com/img/798c/d22a/d24267d6ced85793a61bce3c16029be7?Expires=1670198400&Signature=W3ebIz84heXxOADb1O1LUaE9Op9Y-v5W-EWb2rX2dyFAn2I2aDqehFouiki2hq-X29Gqzi4dpsfYGES1VGEP5o0e6Hgtpt6hPDTEc6LrvvYqc7tj6m0WNv-WBZhMzUYHyHn4nmWg3nB4rbZNsiK7Z~OcbCvIAl4LbNGDeKqEKqIPON9TLbqPmYT70QEjBjIJjKnpVNA6SMBeC0WUoXxOSns3gnaF2XCBCYzJWZupe8ZPsyljrEo7qAAAJNJweIWlGvrUqSlS7WndOLLRE~ex1ZUXflR49cLqVcggHVQ83vxpNewjcIJ6S8E8Qv8EbTURO3HDpMcfPnL2NC682zw2Qw__&Key-Pair-Id=APKAINTVSUGEWH5XD5UA'
        width={592}
        height={444.5}
        alt='Videoplacholder'
        unoptimized
      />
    </Box>
  )
}
