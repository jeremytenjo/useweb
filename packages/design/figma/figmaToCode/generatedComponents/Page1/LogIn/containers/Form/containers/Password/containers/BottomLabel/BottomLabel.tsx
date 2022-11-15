import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

export default function BottomLabel() {
  return (
    <Wrapper>
      <HelperTextText0 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='BottomLabel'
      sx={{
        display: 'grid',
        width: '251px',
        height: '12px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '10px',
        paddingLeft: '5px',
        paddingTop: '0px',
        paddingBottom: '0px',
        paddingRight: '5px',
      }}
    >
      {children}
    </Box>
  )
}

const HelperTextText0 = () => {
  return (
    <UsewebText
      text={'Forgot your password'}
      sx={{
        color: 'rgba(159, 159, 159, 1)',
        fontWeight: 300,
        fontSize: 12,
        fontFamily: 'Gotham',
        lineHeight: '12px',
        textAlign: 'left',
      }}
    />
  )
}
