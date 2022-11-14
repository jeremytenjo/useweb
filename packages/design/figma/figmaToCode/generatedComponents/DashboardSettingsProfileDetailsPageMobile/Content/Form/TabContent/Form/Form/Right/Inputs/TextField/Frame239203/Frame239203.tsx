import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

export default function Frame239203() {
  return (
    <Wrapper>
      <NameText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Frame239203'
      sx={{
        display: 'grid',
        width: '100%',
        height: '35px',
        borderColor: 'rgba(245, 245, 245, 1)',
        borderWidth: '0.8619081377983093px',
        borderRadius: '6.895265102386475px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '-132.73385620117188px',
        paddingLeft: '17.238162994384766px',
        paddingTop: '0px',
        paddingBottom: '0px',
        paddingRight: '17.238162994384766px',
      }}
    >
      {children}
    </Box>
  )
}

const NameText = () => {
  return (
    <UsewebText
      text={'Lee'}
      sx={{
        color: 'rgba(245, 245, 245, 1)',
        fontWeight: 400,
        fontSize: 14,
        fontFamily: 'Poppins',
        lineHeight: '21px',
        textAlign: 'left',
      }}
    />
  )
}
