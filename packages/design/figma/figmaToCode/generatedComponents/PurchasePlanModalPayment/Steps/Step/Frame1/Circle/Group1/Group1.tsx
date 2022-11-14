import React from 'react'
import Box from '@useweb/ui/Box'

export default function Group1() {
  return (
    <Wrapper>
      <Ellipse3 />
      <EllipseRadio />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Group1'
      sx={{
        display: 'grid',
        width: '32px',
        height: '32px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
      }}
    >
      {children}
    </Box>
  )
}

const Ellipse3 = () => {
  return (
    <Box
      data-id='Ellipse3'
      sx={{
        width: '32px',
        height: '32px',
        borderColor: 'rgba(70, 229, 153, 1)',
        borderWidth: '2px',
      }}
    >
      Ellipse3
    </Box>
  )
}
const EllipseRadio = () => {
  return (
    <Box
      data-id='EllipseRadio'
      sx={{
        width: '10px',
        height: '10px',
        color: 'rgba(70, 229, 153, 1)',
        backgroundColor: 'rgba(70, 229, 153, 1)',
      }}
    >
      EllipseRadio
    </Box>
  )
}
