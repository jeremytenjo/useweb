import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebImage from '@useweb/ui/Image'

import FrameWithImage from './containers/FrameWithImage/FrameWithImage'

export default function Rectanges() {
  return (
    <Wrapper>
      <FrameWithImage />
      <ReactangleLinerarGradient />
      <ReactangleImage />
      <RectangleDropShadow />
      <RectangleDropShadow4 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Rectanges'
      sx={{
        display: 'grid',
        width: '1525px',
        height: '173px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '20px',
      }}
    >
      {children}
    </Box>
  )
}

const ReactangleLinerarGradient = () => {
  return (
    <Box
      data-id='ReactangleLinerarGradient'
      sx={{
        width: '318px',
        height: '143px',
        background:
          'linear-gradient(0deg, rgba(0, 154, 117, 1) 0%, rgba(18, 3, 201, 0.92) 100%)',
      }}
    >
      ReactangleLinerarGradient
    </Box>
  )
}

const ReactangleImage = () => {
  return (
    <Box
      data-id='ReactangleImage'
      sx={{
        '& img': { width: '318px', height: '143px' },
      }}
    >
      <UsewebImage
        src='https://s3-alpha-sig.figma.com/img/0cc3/8b65/7eef3b04ece586b2b549f56c820843ab?Expires=1669593600&Signature=JTj6b6snCGNJP8a1-FnyVf5lOpEhAUcXDV-fTKwGOrTN64wJn6ivircMfCc3Kf5HFBSuJf0ZSYn-RtCuCin5YTR~NYO7jdCZA2rxwRYfk1iaDx3FkUalVruBOJQeVLVImqbs9~PyfQJd5yWNPsUU8sJN7G~fwN5JmFqlaQ6NKcm6N59blSOzaJDxhUSCaXItT-fomlqMtKaVql3CwR9oUC39M67PzznEGYkdn2vak8T7K5PoktzmRKiVNG-Q2nwet2AE97~daQug89JE1Dngo2t79y6NTCPudroAPQVPf8doHg6SxlsK9cg0oFXdZx-Aj2DVTE5sK8jj-tC~DCnrrg__&Key-Pair-Id=APKAINTVSUGEWH5XD5UA'
        width={318}
        height={143}
        alt='ReactangleImage'
        unoptimized
      />
    </Box>
  )
}

const RectangleDropShadow = () => {
  return (
    <Box
      data-id='RectangleDropShadow'
      sx={{
        width: '318px',
        height: '143px',
        color: 'rgba(80, 235, 207, 1)',
        backgroundColor: 'rgba(80, 235, 207, 1)',
        boxShadow:
          '0px 0px 22px 2px rgba(238, 162, 48, 0.56),0px 4px 4px 0px rgba(0, 0, 0, 0.25)',
      }}
    >
      RectangleDropShadow
    </Box>
  )
}
const RectangleDropShadow4 = () => {
  return (
    <Box
      data-id='RectangleDropShadow4'
      sx={{
        width: '318px',
        height: '143px',
        boxShadow:
          '0px 0px 22px 2px rgba(238, 162, 48, 0.56),0px 4px 4px 0px rgba(0, 0, 0, 0.25)',
      }}
    >
      RectangleDropShadow4
    </Box>
  )
}
