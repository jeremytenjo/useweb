import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

export default function CtAs() {
  return (
    <Wrapper>
      <EditText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='CtAs'
      sx={{
        display: 'grid',
        width: '59px',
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

const EditText = () => {
  return (
    <UsewebText
      text={'Edit'}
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
