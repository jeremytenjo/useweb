import React from 'react'
import UsewebButton from '@useweb/ui/Button'
import UsewebText from '@useweb/ui/Text'

import KeyboardArrowRight from './containers/KeyboardArrowRight/KeyboardArrowRight'

export type ButtonMainProps = any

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
    <UsewebButton
      data-id='ButtonMain'
      sx={{
        display: 'grid',
        width: '88.61px',
        height: '37.21px',
        borderWidth: '1.033593773841858px',
        borderStyle: 'solid',
        borderColor: 'rgba(19, 50, 64, 1)',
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
    </UsewebButton>
  )
}

const NextText = () => {
  return (
    <UsewebText
      text={`Next`}
      sx={{
        color: 'rgba(19, 50, 64, 1)',
        fontWeight: 600,
        fontSize: 16.537500381469727,
        lineHeight: '22.590227127075195px',
        textAlign: 'left',
      }}
    />
  )
}
