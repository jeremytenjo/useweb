import React from 'react'
import UsewebBox from '@useweb/ui/Box'

import InnerimageIcon from '../../../../../../icons/Innerimage/Innerimage'

export type FrameWithImageProps = any

export default function FrameWithImage() {
  return (
    <Wrapper>
      <InnerimageIcon
        sx={{
          width: '172.14px',
          height: '172.14px',
          backgroundImage:
            'url("https://s3-alpha-sig.figma.com/img/7eb5/b94f/0f094ff8702516fb9fcc88ddcf1c34a8?Expires=1674432000&Signature=n678j22Lq1bPt4xp3Yx65utUsAri4V7x6bS1amZDebkd3h0cXIIhXB5KrlM7fQBuIhRcJRgSrhU50DCBp-Q~H2MYPbtRyiBBTNIO-25h1iABm4QDP8Wn1X~vSvLDIFd6FnWzLeKftVVDM4FC-KsxYXxuynbjvvU1S9n6CvJ7EmNL8RFN4WYxfK3qTh7sqp1MjZYaJZLSvKopVsF3I-cWQZZlijQgOPhCOqd~TnA08vyPtM1OPEquakg6PO5qivhBXTfI9uYN45cH4jx48iLldFpZjrzkyvopRtXqLQNBCo-wfUdlCoGvSQ7bfeWYrOI3ubgpfz5HUWuYH-iAzUChGQ__&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4")',
          borderRadius: '4.485788345336914px',
        }}
        viewBox='0 0 172.14208984375 172.14208984375'
      />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox
      data-id='FrameWithImage'
      sx={{
        display: 'grid',
        width: '173px',
        height: '173px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
      }}
    >
      {children}
    </UsewebBox>
  )
}
