import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

import IconStatementsIcon from '../../../../../../../../../../icons/IconStatements/IconStatements'

export default function SidebarItem() {
  return (
    <Wrapper>
      <IconStatementsIcon
        sx={{ width: '19.38px', height: '14.05px', color: 'rgba(28, 28, 28, 1)' }}
        viewBox='0 0 19.375 14.05224609375'
      />
      <TextText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='SidebarItem'
      sx={{
        display: 'grid',
        width: '100%',
        height: '28px',
        borderRadius: '8px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '2px',
        alignItems: 'center',
        alignContent: 'center',
        paddingTop: '0px',
        paddingBottom: '0px',
      }}
    >
      {children}
    </Box>
  )
}

const TextText = () => {
  return (
    <UsewebText
      text={'Statements'}
      sx={{
        color: 'rgba(28, 28, 28, 1)',
        fontWeight: 400,
        fontSize: 14,
        fontFamily: 'Inter',
        lineHeight: '20px',
        textAlign: 'left',
      }}
    />
  )
}
