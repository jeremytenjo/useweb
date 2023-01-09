import React from 'react'
import UsewebBox from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

import SocialIcon from './containers/SocialIcon/SocialIcon'

export type ComponentWithVariationsProps = any

export default function ComponentWithVariations() {
  return (
    <Wrapper>
      <SocialIcon />
      <BidsText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox
      data-id='ComponentWithVariations'
      sx={{
        display: 'grid',
        width: '100%',
        height: '29px',
        color: 'rgba(249, 249, 249, 1)',
        backgroundColor: 'rgba(249, 249, 249, 1)',
        borderRadius: '76px',
        gridAutoFlow: 'column',
        gridGap: '5px',
        alignItems: 'center',
        alignContent: 'center',
        paddingLeft: '4px',
        paddingTop: '0px',
        paddingBottom: '0px',
        paddingRight: '4px',
      }}
    >
      {children}
    </UsewebBox>
  )
}

const BidsText = () => {
  return (
    <UsewebText
      text={`3 bids`}
      sx={{
        color: 'rgba(4, 15, 5, 1)',
        fontWeight: 400,
        fontSize: 13,
        lineHeight: '21px',
        textAlign: 'left',
      }}
    />
  )
}
