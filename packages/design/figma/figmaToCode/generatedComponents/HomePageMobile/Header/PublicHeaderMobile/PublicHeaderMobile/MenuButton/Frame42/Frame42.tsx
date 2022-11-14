import React from 'react'
import Box from '@useweb/ui/Box'

export default function Frame42() {
  return (
    <Wrapper>
      <Rectangle46 />
      <Rectangle47 />
      <Rectangle48 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Frame42'
      sx={{
        display: 'grid',
        width: '29.59px',
        height: '19.5px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '6.724137783050537px',
      }}
    >
      {children}
    </Box>
  )
}

const Rectangle46 = () => {
  return (
    <Box
      data-id='Rectangle46'
      sx={{
        width: '29.59px',
        height: '2.02px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(255, 255, 255, 1)',
        borderRadius: '6.724137783050537px',
      }}
    >
      Rectangle46
    </Box>
  )
}
const Rectangle47 = () => {
  return (
    <Box
      data-id='Rectangle47'
      sx={{
        width: '29.59px',
        height: '2.02px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(255, 255, 255, 1)',
        borderRadius: '6.724137783050537px',
      }}
    >
      Rectangle47
    </Box>
  )
}
const Rectangle48 = () => {
  return (
    <Box
      data-id='Rectangle48'
      sx={{
        width: '29.59px',
        height: '2.02px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(255, 255, 255, 1)',
        borderRadius: '6.724137783050537px',
      }}
    >
      Rectangle48
    </Box>
  )
}
