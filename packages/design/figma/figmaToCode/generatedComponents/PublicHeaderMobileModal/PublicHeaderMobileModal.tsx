import React from 'react'
import Box from '@useweb/ui/Box'

import NavLinks from './NavLinks/NavLinks'
import Button from './Button/Button'

export default function PublicHeaderMobileModal() {
  return (
    <Wrapper>
      <NavLinks />
      <Button />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='PublicHeaderMobileModal'
      sx={{
        display: 'grid',
        width: '330px',
        height: '302px',
        background:
          'linear-gradient(0deg, rgba(3, 61, 134, 1) 0%, rgba(61, 129, 232, 1) 100%)',
        borderRadius: '5px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '25px',
        justifyContent: 'center',
        alignContent: 'start',
        paddingLeft: '25px',
        paddingRight: '25px',
        paddingTop: '25px',
        paddingBottom: '25px',
        backdropFilter: 'blur(2px)',
      }}
    >
      {children}
    </Box>
  )
}
