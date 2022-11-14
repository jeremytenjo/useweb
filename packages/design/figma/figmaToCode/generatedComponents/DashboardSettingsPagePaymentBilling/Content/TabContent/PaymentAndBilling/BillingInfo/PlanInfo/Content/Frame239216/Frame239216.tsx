import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

import IconArrowUp from './IconArrowUp/IconArrowUp'

export default function Frame239216() {
  return (
    <Wrapper>
      <UpgradePlanText />
      <IconArrowUp />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Frame239216'
      sx={{
        display: 'grid',
        width: '143px',
        height: '33px',
        color: 'rgba(227, 255, 242, 1)',
        backgroundColor: 'rgba(227, 255, 242, 1)',
        borderColor: 'rgba(0, 169, 88, 1)',
        borderWidth: '1px',
        borderRadius: '27px',
        gridAutoFlow: 'column',
        gridGap: '10px',
        alignItems: 'center',
        alignContent: 'center',
        paddingLeft: '16px',
        paddingRight: '16px',
      }}
    >
      {children}
    </Box>
  )
}

const UpgradePlanText = () => {
  return (
    <UsewebText
      text={'Upgrade plan'}
      sx={{
        color: 'rgba(0, 169, 88, 1)',
        fontWeight: 500,
        fontSize: 13,
        fontFamily: 'Poppins',
        lineHeight: '25px',
        textAlign: 'left',
      }}
    />
  )
}
