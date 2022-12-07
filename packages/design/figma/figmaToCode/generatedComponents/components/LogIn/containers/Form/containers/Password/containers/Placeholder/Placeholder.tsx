import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

import EyeIcon from '../../../../../../../../icons/Eye/Eye'

export default function Placeholder() {
  return (
    <Wrapper>
      <Placeholder0Text />
      <EyeIcon
        sx={{
          width: '13.05px',
          height: '11.03px',
          borderWidth: '0.9999999403953552px',
          borderStyle: 'solid',
          borderColor: 'rgba(144, 144, 144, 1)',
        }}
        viewBox='0 0 13.04669189453125 11.033447265625'
      />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Placeholder'
      sx={{
        display: 'grid',
        width: '100%',
        height: '42px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(255, 255, 255, 1)',
        borderWidth: '1px',
        borderStyle: 'solid',
        borderColor: 'rgba(144, 144, 144, 1)',
        borderRadius: '8px',
        gridAutoFlow: 'column',
        alignItems: 'center',
        alignContent: 'center',
        justifyContent: 'space-between',
        paddingLeft: '14px',
        paddingTop: '0px',
        paddingBottom: '0px',
        paddingRight: '14px',
      }}
    >
      {children}
    </Box>
  )
}

const Placeholder0Text = () => {
  return (
    <UsewebText
      text={'Placeholder'}
      sx={{
        color: 'rgba(159, 159, 159, 1)',
        fontWeight: 400,
        fontSize: 14,
        fontFamily: 'Gotham',
        lineHeight: '14px',
        textAlign: 'left',
      }}
    />
  )
}
