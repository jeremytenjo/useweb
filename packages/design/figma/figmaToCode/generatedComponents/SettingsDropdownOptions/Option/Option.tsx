import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

export default function Option() {
  return (
    <Wrapper>
      <AccountText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Option'
      sx={{
        display: 'grid',
        width: '332px',
        height: '37px',
        background:
          'linear-gradient(0deg, rgba(63, 148, 255, 1) 0%, rgba(0, 95, 237, 1) 100%)',
        borderRadius: '8px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '10px',
        alignItems: 'center',
        alignContent: 'center',
        paddingLeft: '58px',
        paddingTop: '0px',
        paddingBottom: '0px',
        paddingRight: '58px',
      }}
    >
      {children}
    </Box>
  )
}

const AccountText = () => {
  return (
    <UsewebText
      text={'Account'}
      sx={{
        color: 'rgba(255, 255, 255, 1)',
        fontWeight: 500,
        fontSize: 15,
        fontFamily: 'Fira Sans',
        lineHeight: '16.759357452392578px',
        textAlign: 'left',
      }}
    />
  )
}
