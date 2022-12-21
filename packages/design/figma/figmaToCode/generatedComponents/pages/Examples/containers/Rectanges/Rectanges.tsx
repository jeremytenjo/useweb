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
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Rectanges'
      sx={{
        display: 'grid',
        width: '1187px',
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
    ></Box>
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
        src='https://s3-alpha-sig.figma.com/img/0cc3/8b65/7eef3b04ece586b2b549f56c820843ab?Expires=1672617600&Signature=qAHER41eOpRXhUgri~qKV42w6fCq~Um9~8Eheihd6NVsgNpYm36CAEKAMMhkR~oBJ5a9bXCdjaG1SbNnELAgSVlTS5wFcLB-FoaER0XLoFF5UecT3GJ7pCS1~h5mdyciqdYEJal8Kh7q-YfRjjnRazKUrKp--AIVUg6u7CKL6~HAthZLsA~AQC~PZQm01IfySsyXDTQT1nYQxE7SG61yIq~zhvNAuJqQIUH889g9P2MkPfnZtEIMI3hub7-ecIms9czK35hxsiFloOBJS8RjL~PVpy2CrGvNlt~d4J9AxZjxlfwLmYvj6qQ9pcX~htcJoutcL-fUO4yaRDW9OQym3w__&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4'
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
    ></Box>
  )
}
