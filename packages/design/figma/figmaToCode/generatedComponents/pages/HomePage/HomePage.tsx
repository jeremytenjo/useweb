import React from 'react'
import UsewebBox from '@useweb/ui/Box'

import LibraryComponent from './containers/LibraryComponent/LibraryComponent'

export default function HomePage() {
  return (
    <Wrapper>
      <LibraryComponent />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox
      data-id='HomePage'
      sx={{
        display: 'grid',
        width: '358px',
        height: '376px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(255, 255, 255, 1)',
        gridAutoFlow: 'column',
        gridGap: '10px',
        paddingLeft: '49px',
        paddingRight: '49px',
        paddingTop: '35px',
        paddingBottom: '35px',
      }}
    >
      {children}
    </UsewebBox>
  )
}
