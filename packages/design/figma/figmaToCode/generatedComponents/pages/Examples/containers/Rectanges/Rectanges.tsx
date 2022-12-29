import React from 'react'
import UsewebBox from '@useweb/ui/Box'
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
    <UsewebBox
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
    </UsewebBox>
  )
}

const ReactangleLinerarGradient = () => {
  return (
    <UsewebBox
      data-id='ReactangleLinerarGradient'
      sx={{
        width: '318px',
        height: '143px',
        background:
          'linear-gradient(0deg, rgba(0, 154, 117, 1) 0%, rgba(18, 3, 201, 0.92) 100%)',
      }}
    ></UsewebBox>
  )
}

const ReactangleImage = () => {
  return (
    <UsewebBox
      data-id='ReactangleImage'
      sx={{
        '& img': { width: '318px', height: '143px' },
      }}
    >
      <UsewebImage
        src='https://s3-alpha-sig.figma.com/img/0cc3/8b65/7eef3b04ece586b2b549f56c820843ab?Expires=1673222400&Signature=SBO1gG92VzBspf8CGNI4t4svFGPgZfHPp1hylE97TJ4xMVC2X74ksEf3IakZ~WkSF89wTcrn4NPpkxH~RJIni~Y7lAtKUDiH1glt8ICeq-lzC2vPDZiELDsG0Q6LYj8oIClXryb80zBhrxWBGe44jxgjcXocI8RU1sKUwrKFpuzOBoUSD182~MPvJeSpCUhhh2e8xQ25LKCbmMY8Fj767IlGV8aF4jUNWqNSMXyHXP60QcgT85wqAgWIiLaP6lsFwwQeR3j3fUdrZWVyT6yRqWL4IvCE-83PBV3pzoWh-NdF-stD1WbVX7TwXZ4wqsLoJbmLDoM5R3wiIkc4ojRECQ__&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4'
        width={318}
        height={143}
        alt='ReactangleImage'
        unoptimized
      />
    </UsewebBox>
  )
}

const RectangleDropShadow = () => {
  return (
    <UsewebBox
      data-id='RectangleDropShadow'
      sx={{
        width: '318px',
        height: '143px',
        color: 'rgba(80, 235, 207, 1)',
        backgroundColor: 'rgba(80, 235, 207, 1)',
        boxShadow:
          '0px 0px 22px 2px rgba(238, 162, 48, 0.56),0px 4px 4px 0px rgba(0, 0, 0, 0.25)',
      }}
    ></UsewebBox>
  )
}
