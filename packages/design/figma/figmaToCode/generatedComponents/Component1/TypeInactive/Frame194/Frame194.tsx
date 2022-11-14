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
        color: 'rgba(212, 212, 212, 1)',
        backgroundColor: 'rgba(212, 212, 212, 1)',
        borderColor: 'rgba(0, 0, 0, 1)',
        borderWidth: '0.5px',
        borderRadius: '4px',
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
