import React from 'react'
import UsewebBox from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

import IconSearchIcon from '../../../../../../icons/IconSearch/IconSearch'

export type CreatorQueryProps = any

export default function CreatorQuery() {
  return (
    <Wrapper>
      <IconSearchIcon
        sx={{ width: '15px', height: '15px' }}
        viewBox='0 0 15.0003662109375 15'
      />
      <SearchForCreatorText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox
      data-id='CreatorQuery'
      sx={{
        display: 'grid',
        width: '239.2px',
        height: '36px',
        borderWidth: '2px',
        borderStyle: 'solid',
        borderColor: 'rgba(231, 231, 231, 1)',
        borderRadius: '20px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '15px',
        alignItems: 'center',
        alignContent: 'center',
        paddingLeft: '18px',
        paddingRight: '18px',
        paddingTop: '10px',
        paddingBottom: '10px',
      }}
    >
      {children}
    </UsewebBox>
  )
}

const SearchForCreatorText = () => {
  return (
    <UsewebText
      text={`Search for creator`}
      sx={{
        color: 'rgba(94, 94, 94, 1)',
        fontWeight: 400,
        fontSize: 13,
        lineHeight: '15.732954025268555px',
        textAlign: 'left',
      }}
    />
  )
}
