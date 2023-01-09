import React from 'react'
import UsewebBox from '@useweb/ui/Box'

import IconLabel from './containers/IconLabel/IconLabel'
import VuesaxLinearArrowDown from './containers/VuesaxLinearArrowDown/VuesaxLinearArrowDown'

export type EfefeProps = any

export default function Efefe() {
  return (
    <Wrapper>
      <IconLabel />
      <VuesaxLinearArrowDown />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox
      data-id='Efefe'
      sx={{
        display: 'grid',
        width: '260px',
        height: '34px',
        color: 'rgba(146, 95, 240, 1)',
        backgroundColor: 'rgba(146, 95, 240, 1)',
        borderRadius: '6px',
        gridAutoFlow: 'column',
        alignItems: 'center',
        alignContent: 'center',
        justifyContent: 'space-between',
        paddingLeft: '16px',
        paddingTop: '0px',
        paddingBottom: '0px',
        paddingRight: '16px',
      }}
    >
      {children}
    </UsewebBox>
  )
}
