import React from 'react'
import Box from '@useweb/ui/Box'

import LeftButton from './containers/LeftButton/LeftButton'
import Number from './containers/Number/Number'
import Button from './containers/Button/Button'
import Button3 from './containers/Button/Button'
import Button4 from './containers/Button/Button'
import Button5 from './containers/Button/Button'
import RightButton from './containers/RightButton/RightButton'

export default function Pagination() {
  return (
    <Wrapper>
      <LeftButton />
      <Number />
      <Button />
      <Button3 />
      <Button4 />
      <Button5 />
      <RightButton />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Pagination'
      sx={{
        display: 'grid',
        width: '244px',
        height: '28px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '8px',
        alignItems: 'center',
        alignContent: 'center',
      }}
    >
      {children}
    </Box>
  )
}
