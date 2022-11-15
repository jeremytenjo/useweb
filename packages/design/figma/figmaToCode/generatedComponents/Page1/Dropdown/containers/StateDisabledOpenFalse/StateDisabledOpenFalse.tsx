import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

import VuesaxLinearArrowRight from './containers/VuesaxLinearArrowRight/VuesaxLinearArrowRight'

export default function StateDisabledOpenFalse() {
  return (
    <Wrapper>
      <DropdownText0 />
      <VuesaxLinearArrowRight />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='StateDisabledOpenFalse'
      sx={{
        display: 'grid',
        width: '151px',
        height: '34px',
        color: 'rgba(230, 230, 230, 1)',
        backgroundColor: 'rgba(230, 230, 230, 1)',
        borderColor: 'rgba(159, 159, 159, 1)',
        borderWidth: '0.5px',
        borderRadius: '5px',
        gridAutoFlow: 'column',
        alignItems: 'center',
        alignContent: 'center',
        justifyContent: 'space-between',
        paddingLeft: '10px',
        paddingTop: '0px',
        paddingBottom: '0px',
        paddingRight: '10px',
      }}
    >
      {children}
    </Box>
  )
}

const DropdownText0 = () => {
  return (
    <UsewebText
      text={'Dropdown'}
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
