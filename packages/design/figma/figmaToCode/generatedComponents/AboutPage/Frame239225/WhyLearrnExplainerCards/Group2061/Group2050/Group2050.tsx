import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'
import UsewebImage from '@useweb/ui/Image'

export default function Group2050() {
  return (
    <Wrapper>
      <Rectangle704 />
      <GrowText />
      <Rectangle705 />
      <LearnHowToAdvertiseAText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Group2050'
      sx={{
        display: 'grid',
        width: '347.57px',
        height: '447.76px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
      }}
    >
      {children}
    </Box>
  )
}

const Rectangle704 = () => {
  return (
    <Box
      data-id='Rectangle704'
      sx={{
        width: '346.57px',
        height: '447.76px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(255, 255, 255, 1)',
        borderRadius: '17.91044807434082px',
      }}
    >
      Rectangle704
    </Box>
  )
}
const GrowText = () => {
  return (
    <UsewebText
      text={'Grow'}
      sx={{
        color: 'rgba(24, 45, 153, 1)',
        fontWeight: 700,
        fontSize: 21.492538452148438,
        fontFamily: 'Poppins',
        lineHeight: '29.5522403717041px',
        textAlign: 'center',
      }}
    />
  )
}

const Rectangle705 = () => {
  return (
    <Box
      data-id='Rectangle705'
      sx={{
        '& img': {
          width: '274.93px',
          height: '231.04px',
          color: 'rgba(237, 242, 242, 1)',
          backgroundColor: 'rgba(237, 242, 242, 1)',
          borderRadius: '7.16417932510376px',
        },
      }}
    >
      <UsewebImage
        src='https://s3-alpha-sig.figma.com/img/3367/5909/b98bee46507cb0436889b8f3b85a664a?Expires=1669593600&Signature=baA~AoLI4kbpYpxn1TmOg1cnyxU-laAj~9rnwfb~oZnz6vNuVM6E0vSQS-c-AuRkWANrsHMNW7NL8NgfAImRsIbZyYXCvhW830mTHqTPCFLK48OwpVjBckl7FgttBs7b~-PXrLXQskNI-q576lICs9rnrdBkCBaU1bBgSzAyLh~4uaMvGAIfUZ0h60xU1NBeJE9vSqVqH1LyHIIeklStu3ZRE3F9C4-jzRwwSEkSxm00~ND7oGd1KcO58uXD1Y7BNgHT9zm2DQpqibJ88rqSsg0hVmQ4c-wonel7kLvws1vXk14tQ3NOjN-xAKr2ntHQzaryqOg8vXPmLI5XGx4lMQ__&Key-Pair-Id=APKAINTVSUGEWH5XD5UA'
        width={274.93}
        height={231.04}
        alt='Rectangle705'
        unoptimized
      />
    </Box>
  )
}

const LearnHowToAdvertiseAText = () => {
  return (
    <UsewebText
      text={'Learn how to advertise and market your game to get players!'}
      sx={{
        color: 'rgba(124, 123, 144, 1)',
        fontWeight: 600,
        fontSize: 16.119403839111328,
        fontFamily: 'Poppins',
        lineHeight: '29.5522403717041px',
        textAlign: 'center',
      }}
    />
  )
}
