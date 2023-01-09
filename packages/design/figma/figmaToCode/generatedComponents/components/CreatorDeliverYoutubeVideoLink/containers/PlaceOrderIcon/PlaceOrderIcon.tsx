import React from 'react'
import UsewebBox from '@useweb/ui/Box'

import DocumentIcon from '../../../../icons/Document/Document'

export type PlaceOrderIconProps = any

export default function PlaceOrderIcon() {
  return (
    <Wrapper>
      <DocumentIcon
        sx={{ width: '20px', height: '28px', color: 'rgba(78, 33, 114, 1)' }}
        viewBox='0 0 20 28'
      />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox
      data-id='PlaceOrderIcon'
      sx={{
        display: 'grid',
        width: '50px',
        height: '50px',
        color: 'rgba(230, 199, 255, 1)',
        backgroundColor: 'rgba(230, 199, 255, 1)',
        borderRadius: '81px',
        gridAutoFlow: 'column',
        gridGap: '10px',
        alignItems: 'center',
        alignContent: 'center',
        justifyContent: 'center',
        paddingLeft: '3px',
        paddingTop: '0px',
        paddingBottom: '0px',
        paddingRight: '3px',
      }}
    >
      {children}
    </UsewebBox>
  )
}
