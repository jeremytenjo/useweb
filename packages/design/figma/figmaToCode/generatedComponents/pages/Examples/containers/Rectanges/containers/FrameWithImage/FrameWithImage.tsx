import React from 'react'
import Box from '@useweb/ui/Box'

import InnerimageIcon from '../../../../../../icons/Innerimage/Innerimage'

export default function FrameWithImage() {
  return (
    <Wrapper>
      <InnerimageIcon
        sx={{
          width: '172.14px',
          height: '172.14px',
          backgroundImage:
            'url("https://s3-alpha-sig.figma.com/img/7eb5/b94f/0f094ff8702516fb9fcc88ddcf1c34a8?Expires=1671408000&Signature=Bd0PeNyMbgFHMoyP3X-0a-~HzStaKWWaSp6JNKI6W5MLcchFBFmjbjRmRYXBgJ0I0EAQGsYYGxSPeIbHi8zsHOsfIfXh90pOSP585UaPtkiN6zwMEdcLKcF19qWJi5wZAZThMNjDus~OoUuS9hgjHT9pvcwWGL75C-pJ4KbkaV-AASqDux4J22I9oTav0o5SQ8MXoV-oGpVXKJhzO7WZYVZYCTPX6XK1ogiRJkvwFxxRkqVr258rhP2yvm5l4T607SfQDVs9gurhzFJknHjIe4ge26HFc0pFn8W1CwC1c4OUQraeDz1zkcT35t4~4WCULowg24CzX~FX6oiG63lncw__&Key-Pair-Id=APKAINTVSUGEWH5XD5UA")',
          borderRadius: '4.485788345336914px',
        }}
        viewBox='0 0 172.14208984375 172.14208984375'
      />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='FrameWithImage'
      sx={{
        display: 'grid',
        width: '173px',
        height: '173px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
      }}
    >
      {children}
    </Box>
  )
}
