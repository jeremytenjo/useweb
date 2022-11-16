import React from 'react'
import Box from '@useweb/ui/Box'

import Header from './containers/Header/Header'
import ChooseYourPlan from './containers/ChooseYourPlan/ChooseYourPlan'

export default function Form() {
  return (
    <Wrapper>
      <Header />
      <ChooseYourPlan />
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
        height: '1395.89px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '21.547704696655273px',
        justifyContent: 'center',
        alignContent: 'start',
      }}
    >
      {children}
    </Box>
  )
}
