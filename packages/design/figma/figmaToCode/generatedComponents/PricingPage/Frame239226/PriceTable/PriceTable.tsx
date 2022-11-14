import React from 'react'
import Box from '@useweb/ui/Box'

import Frame42915 from './Frame42915/Frame42915'
import Frame42917 from './Frame42917/Frame42917'
import Frame42916 from './Frame42916/Frame42916'
import Button from './Button/Button'

export default function PriceTable() {
  return (
    <Wrapper>
      <Frame42915 />
      <Frame42917 />
      <Frame42916 />
      <Button />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='PriceTable'
      sx={{
        display: 'grid',
        width: '1198px',
        height: '708px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
      }}
    >
      {children}
    </Box>
  )
}
