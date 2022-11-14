import React from 'react'
import Box from '@useweb/ui/Box'

import CardNumber from './CardNumber/CardNumber'
import IconVisa from './IconVisa/IconVisa'

export default function Frame194() {
  return (
    <Wrapper>
      <CardNumber />
      <IconVisa />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Frame194'
      sx={{
        display: 'grid',
        width: '334px',
        height: '41px',
        borderColor: 'rgba(244, 53, 75, 1)',
        borderWidth: '1px',
        borderRadius: '4px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        alignItems: 'center',
        alignContent: 'center',
        justifyContent: 'space-between',
        paddingLeft: '20px',
        paddingTop: '0px',
        paddingBottom: '0px',
        paddingRight: '20px',
      }}
    >
      {children}
    </Box>
  )
}
