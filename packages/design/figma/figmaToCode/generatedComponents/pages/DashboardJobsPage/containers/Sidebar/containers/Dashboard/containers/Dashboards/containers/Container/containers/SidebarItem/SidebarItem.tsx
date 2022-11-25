import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

import IconJobsIcon from '../../../../../../../../../../../../icons/IconJobs/IconJobs'

export default function SidebarItem() {
  return (
    <Wrapper>
      <IconJobsIcon
        sx={{ width: '16.25px', height: '16.25px', color: 'rgba(28, 28, 28, 1)' }}
        viewBox='0 0 16.249267578125 16.25'
      />
      <TextText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='SidebarItem'
      sx={{
        display: 'grid',
        width: '100%',
        height: '28px',
        borderRadius: '8px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '2px',
        paddingTop: '0px',
        paddingBottom: '0px',
      }}
    >
      {children}
    </Box>
  )
}

const TextText = () => {
  return (
    <UsewebText
      text={'Jobs'}
      sx={{
        color: 'rgba(28, 28, 28, 1)',
        fontWeight: 400,
        fontSize: 14,
        fontFamily: 'Inter',
        lineHeight: '20px',
        textAlign: 'left',
      }}
    />
  )
}
