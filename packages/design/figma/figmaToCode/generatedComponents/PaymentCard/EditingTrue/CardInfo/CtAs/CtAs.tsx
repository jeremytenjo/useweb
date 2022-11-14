import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

export default function CtAs() {
  return (
    <Wrapper>
      <CancelText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='CtAs'
      sx={{
        display: 'grid',
        width: '84px',
        height: '33px',
        borderColor: 'rgba(255, 255, 255, 1)',
        borderWidth: '1px',
        borderRadius: '39px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '10px',
        alignItems: 'center',
        alignContent: 'center',
        paddingLeft: '16px',
        paddingRight: '16px',
      }}
    >
      {children}
    </Box>
  )
}

const CancelText = () => {
  return (
    <UsewebText
      text={'Cancel'}
      sx={{
        color: 'rgba(255, 255, 255, 1)',
        fontWeight: 500,
        fontSize: 14,
        fontFamily: 'Poppins',
        lineHeight: '25px',
        textAlign: 'left',
      }}
    />
  )
}
