import React from 'react'
import Box from '@useweb/ui/Box'

import Button from './containers/Button/Button'
import Button1 from './containers/Button/Button'
import Button2 from './containers/Button/Button'
import Button3 from './containers/Button/Button'
import Button4 from './containers/Button/Button'
import Button5 from './containers/Button/Button'
import Button6 from './containers/Button/Button'

export default function Pagination() {
  return (
    <Wrapper>
      <Button />
      <Button1 />
      <Button2 />
      <Button3 />
      <Button4 />
      <Button5 />
      <Button6 />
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
