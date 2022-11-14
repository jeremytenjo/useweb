import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

import Frame239194 from './Frame239194/Frame239194'
import SocialLinks from './SocialLinks/SocialLinks'
import Links from './Links/Links'

export default function Ctas() {
  return (
    <Wrapper>
      <Frame239194 />
      <SocialLinks />
      <Links />
      <SplitBrickAcademyAllText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Ctas'
      sx={{
        display: 'grid',
        width: '284px',
        height: '653.9px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '32px',
      }}
    >
      {children}
    </Box>
  )
}

const SplitBrickAcademyAllText = () => {
  return (
    <UsewebText
      text={'@ 2022 SplitBrick Academy . All rights reserved.'}
      sx={{
        color: 'rgba(255, 255, 255, 1)',
        fontWeight: 400,
        fontSize: 12,
        fontFamily: 'Poppins',
        lineHeight: '18px',
        textAlign: 'center',
      }}
    />
  )
}
