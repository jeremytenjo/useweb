import React from 'react'
import MuiButton from '@useweb/ui/Button'
import UsewebText from '@useweb/ui/Text'

import KeyboardArrowRight from './containers/KeyboardArrowRight/KeyboardArrowRight'

export default function ButtonMain() {
  return (
    <Wrapper>
      <NextText />
      <KeyboardArrowRight />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <MuiButton
      data-id='ButtonMain'
      sx={{
        display: 'grid',
        width: '88.61px',
        height: '37.21px',
        borderWidth: '1.033593773841858px',
        borderStyle: 'solid',
        borderTop: 'undefinedpx solid rgba(19, 50, 64, 1)',
        borderRight: 'undefinedpx solid rgba(19, 50, 64, 1)',
        borderBottom: 'undefinedpx solid rgba(19, 50, 64, 1)',
        borderLeft: 'undefinedpx solid rgba(19, 50, 64, 1)',
        borderRadius: '4.134375095367432px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        paddingLeft: '12.403125762939453px',
        paddingRight: '12.403125762939453px',
        paddingTop: '6.201562881469727px',
        paddingBottom: '6.201562881469727px',
      }}
      name='button main'
    >
      {children}
    </MuiButton>
  )
}

const NextText = () => {
  return (
    <UsewebText
      text={'Next'}
      sx={{
        color: 'rgba(19, 50, 64, 1)',
        fontWeight: 600,
        fontSize: 16.537500381469727,
        fontFamily: 'Manrope',
        lineHeight: '22.590227127075195px',
        textAlign: 'left',
      }}
    />
  )
}
