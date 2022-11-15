import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

import VuesaxLinearArrowRight from './containers/VuesaxLinearArrowRight/VuesaxLinearArrowRight'

export default function StatePressedOpenFalse() {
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
      data-id='StatePressedOpenFalse'
      sx={{
        display: 'grid',
        width: '151px',
        height: '34px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(255, 255, 255, 1)',
        borderColor: 'rgba(168, 127, 243, 1)',
        borderWidth: '1px',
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
        color: 'rgba(168, 127, 243, 1)',
        fontWeight: 400,
        fontSize: 14,
        fontFamily: 'Gotham',
        lineHeight: '14px',
        textAlign: 'left',
      }}
    />
  )
}
