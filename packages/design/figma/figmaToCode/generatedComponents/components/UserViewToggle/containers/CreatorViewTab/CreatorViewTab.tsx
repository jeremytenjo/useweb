import React from 'react'
import UsewebBox from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

export type CreatorViewTabProps = any

export default function CreatorViewTab() {
  return (
    <Wrapper>
      <CreatorViewText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox
      data-id='CreatorViewTab'
      sx={{
        display: 'grid',
        alignContent: 'start',
        width: '75px',
        height: '28px',
        borderRadius: '7px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '10px',
        paddingLeft: '7px',
        paddingRight: '7px',
        paddingTop: '4px',
        paddingBottom: '4px',
      }}
    >
      {children}
    </UsewebBox>
  )
}

const CreatorViewText = () => {
  return (
    <UsewebText
      text={`Brand View`}
      sx={{
        color: 'rgba(4, 15, 5, 1)',
        fontWeight: 400,
        fontSize: 11,
        lineHeight: '20px',
        textAlign: 'left',
      }}
    />
  )
}
