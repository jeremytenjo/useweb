import React from 'react'
import Box from '@useweb/ui/Box'

import CategoryList from './CategoryList/CategoryList'

export default function Categories() {
  return (
    <Wrapper>
      <CategoryList />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Categories'
      sx={{
        display: 'grid',
        width: '100%',
        height: '30.41px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '10px',
        paddingRight: '20px',
      }}
    >
      {children}
    </Box>
  )
}
