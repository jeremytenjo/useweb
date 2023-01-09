import React from 'react'
import UsewebBox from '@useweb/ui/Box'

import Center from './containers/Center/Center'

export type IssueProps = any

export default function Issue() {
  return (
    <Wrapper>
      <Center />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox
      data-id='Issue'
      sx={{
        display: 'grid',
        width: '90.62px',
        height: '111px',
        color: 'rgba(247, 250, 252, 1)',
        backgroundColor: 'rgba(247, 250, 252, 1)',
        borderRadius: '10px',
        gridAutoFlow: 'column',
        gridGap: '10px',
        alignItems: 'center',
        alignContent: 'center',
        justifyContent: 'center',
        paddingLeft: '22px',
        paddingRight: '22px',
        paddingTop: '20px',
        paddingBottom: '20px',
      }}
    >
      {children}
    </UsewebBox>
  )
}
