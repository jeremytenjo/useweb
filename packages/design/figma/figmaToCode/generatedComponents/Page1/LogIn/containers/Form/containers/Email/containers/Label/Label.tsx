import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

export default function Label() {
  return (
    <Wrapper>
      <Label0Text0 />
      <SecondLabelText1 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Label'
      sx={{
        display: 'grid',
        width: '100%',
        height: '16px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        alignItems: 'center',
        alignContent: 'center',
        justifyContent: 'space-between',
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

const Label0Text0 = () => {
  return (
    <UsewebText
      text={'Email'}
      sx={{
        color: 'rgba(41, 41, 41, 1)',
        fontWeight: 400,
        fontSize: 16,
        fontFamily: 'Gotham',
        lineHeight: '16px',
        textAlign: 'left',
      }}
    />
  )
}

const SecondLabelText1 = () => {
  return (
    <UsewebText
      text={'Mandatory'}
      sx={{
        color: 'rgba(159, 159, 159, 1)',
        fontWeight: 400,
        fontSize: 14,
        fontFamily: 'Gotham',
        lineHeight: '14px',
        textAlign: 'left',
      }}
    />
  )
}
