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
        backgroundColor: 'rgba(24, 45, 153, 1)',
        fontWeight: 700,
        fontSize: 21.492538452148438,
        textAlign: 'TOP',
        fontFamily: 'Poppins',
        lineHeight: '29.5522403717041px',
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
        src='https://s3-alpha-sig.figma.com/img/3367/5909/b98bee46507cb0436889b8f3b85a664a?Expires=1668988800&Signature=bagLVUfJwSl3rYFZ3ACjpXooLTyQJ-pqKot8L96hB8huKIvHE9yC1irKYDq7qdogkvqfJSCY4U3~j4zClEGT-NIl61zDMfT718vm13p68lDJNwxPOGODXkxhW2c5BvRVwbffLfX4HzeQKRsTFXTy7iKQsSccpzUOzmeCN8hMN-5ScPMsI9XfXha9zFxz4fdOlP9dS4PVXirJZHwWbHdrph8PlsQrqSGE2XWGxLK9USIDeHTWgZvT8lc3E1Y9HPaA1XmRFOkzXLu54jek0NS7L~lG259FlfszbtCISJg13AMcRp~o4nxk8V~unkvg-R2UQxjWw-wrXx0QBZTk4HH7SQ__&Key-Pair-Id=APKAINTVSUGEWH5XD5UA'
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
        backgroundColor: 'rgba(124, 123, 144, 1)',
        fontWeight: 600,
        fontSize: 16.119403839111328,
        textAlign: 'TOP',
        fontFamily: 'Poppins',
        lineHeight: '29.5522403717041px',
      }}
    />
  )
}
