import React from 'react'
import Box from '@useweb/ui/Box'

import TabContent from './containers/TabContent/TabContent'

export default function Form() {
  return (
    <Wrapper>
      <TabContent />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Form'
      sx={{
        display: 'grid',
        width: '100%',
        height: '1468.12px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '10px',
      }}
    >
      {children}
    </Box>
  )
}
