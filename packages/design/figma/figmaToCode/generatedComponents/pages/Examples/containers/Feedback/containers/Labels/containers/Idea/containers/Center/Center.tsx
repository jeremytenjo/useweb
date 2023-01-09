import React from 'react'
import UsewebBox from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

import IconIdeaIcon from '../../../../../../../../../../icons/IconIdea/IconIdea'

export type CenterProps = any

export default function Center() {
  return (
    <Wrapper>
      <IconIdeaIcon
        sx={{ width: '28px', height: '46.58px' }}
        viewBox='0 0 28 46.577392578125'
      />
      <TitleText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox
      data-id='Center'
      sx={{
        display: 'grid',
        alignContent: 'start',
        width: '29px',
        height: '70px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '8px',
      }}
    >
      {children}
    </UsewebBox>
  )
}

const TitleText = () => {
  return (
    <UsewebText
      text={`Idea`}
      sx={{
        color: 'rgba(74, 85, 104, 1)',
        fontWeight: 600,
        fontSize: 14,
        lineHeight: '14px',
        textAlign: 'center',
      }}
    />
  )
}
