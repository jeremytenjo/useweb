import React from 'react'
import Box from '@useweb/ui/Box'

import Aaa from './containers/Aaa/Aaa'
import Asdfee from './containers/Asdfee/Asdfee'
import Asdfbadb from './containers/Asdfbadb/Asdfbadb'
import Bvbds from './containers/Bvbds/Bvbds'
import Afaffa from './containers/Afaffa/Afaffa'
import Efefe from './containers/Efefe/Efefe'
import Gafgag from './containers/Gafgag/Gafgag'
import Zxcvzxcv from './containers/Zxcvzxcv/Zxcvzxcv'
import Asdfasdf from './containers/Asdfasdf/Asdfasdf'

export default function VerticalMenu() {
  return (
    <Wrapper>
      <Aaa />
      <Asdfee />
      <Asdfbadb />
      <Bvbds />
      <Afaffa />
      <Efefe />
      <Gafgag />
      <Zxcvzxcv />
      <Asdfasdf />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='VerticalMenu'
      sx={{
        display: 'grid',
        width: '260px',
        height: '306px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(0, 0, 0, 0)',
      }}
    >
      {children}
    </Box>
  )
}
