import React from 'react'
import Box from '@useweb/ui/Box'

export default function Theme() {
  return (
    <Wrapper>
      <Rectangle_708 />
      <Rectangle_710 />
      <Rectangle_709 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Theme'
      sx={{
        display: 'grid',
        width: '599px',
        height: '194px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(255, 255, 255, 1)',
        gridAutoFlow: 'column',
        gridGap: '26px',
        paddingLeft: '26px',
        paddingRight: '26px',
        paddingTop: '21px',
        paddingBottom: '21px',
      }}
    >
      {children}
    </Box>
  )
}

const Rectangle_708 = () => {
  return (
    <Box
      data-id='Rectangle_708'
      sx={{
        width: '165px',
        height: '152px',
        color: 'rgba(125, 23, 255, 1)',
        backgroundColor: 'rgba(125, 23, 255, 1)',
      }}
    ></Box>
  )
}
const Rectangle_710 = () => {
  return (
    <Box
      data-id='Rectangle_710'
      sx={{
        width: '165px',
        height: '152px',
        color: 'rgba(255, 51, 51, 1)',
        backgroundColor: 'rgba(255, 51, 51, 1)',
      }}
    ></Box>
  )
}
const Rectangle_709 = () => {
  return (
    <Box
      data-id='Rectangle_709'
      sx={{
        width: '165px',
        height: '152px',
        background:
          'linear-gradient(0deg, rgba(51, 255, 206, 1) 0%, rgba(129, 51, 255, 0.8) 100%)',
      }}
    ></Box>
  )
}
