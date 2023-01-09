import React from 'react'
import UsewebBox from '@useweb/ui/Box'

import LibraryComponent from '../../components/LibraryComponent/LibraryComponent'

import Asdfasdf from './containers/Asdfasdf/Asdfasdf'

export type PageWithLibComponentProps = any

export default function PageWithLibComponent() {
  return (
    <Wrapper>
      <LibraryComponent />
      <Asdfasdf />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox
      data-id='PageWithLibComponent'
      sx={{
        display: 'grid',
        width: '464px',
        height: '184px',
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
