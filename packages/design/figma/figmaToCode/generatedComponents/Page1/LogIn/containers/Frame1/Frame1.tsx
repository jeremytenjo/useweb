import React from 'react'
import Box from '@useweb/ui/Box'

import InputText from './containers/InputText/InputText'
import InputText1 from './containers/InputText/InputText'
import Buttons from './containers/Buttons/Buttons'

export default function Frame1() {
  return (
    <Wrapper>
      <InputText />
      <InputText1 />
      <Buttons />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Frame1'
      sx={{
        display: 'grid',
        width: '250px',
        height: '227px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '20px',
      }}
    >
      {children}
    </Box>
  )
}
