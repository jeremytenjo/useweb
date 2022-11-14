import React from 'react'
import Box from '@useweb/ui/Box'

import Label from './containers/Label/Label'
import Placeholder from './containers/Placeholder/Placeholder'
import Label2 from './containers/Label/Label'

export default function InputText() {
  return (
    <Wrapper>
      <Label />
      <Placeholder />
      <Label2 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='InputText'
      sx={{
        display: 'grid',
        width: '250px',
        height: '82px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '5px',
      }}
    >
      {children}
    </Box>
  )
}
