import React from 'react'
import UsewebBox from '@useweb/ui/Box'

import InnerimageIcon from '../../../../../../icons/Innerimage/Innerimage'

export default function FrameWithImage() {
  return (
    <Wrapper>
      <InnerimageIcon
        sx={{
          width: '172.14px',
          height: '172.14px',
          backgroundImage:
            'url("https://s3-alpha-sig.figma.com/img/7eb5/b94f/0f094ff8702516fb9fcc88ddcf1c34a8?Expires=1673222400&Signature=OU7meaLLcfKvdhlNfcqo-J~Hn9f6qWIy4d-2Wm9dO8cHEdOzTFvz~rezHjicTiZuRvnAU1L5IGzMhMcevoiOFDwXhl~RWbpwYT8-7Be~-l~ZhAAhvoQbMdTvnNti3VCNmTioJDrNJpRpRmijL8kJz16deoTQ7rrfIKZ~xQwlwcVd-~QO-r661TrZQJvQWhKKwgYuKRYROh5-skPuvtFgG9gppHkySFvQPS6F9VtfgPTZFeCqCMrq2TQqX5mE1LVq3T3bU3uStGp7USXl9TuYHftXEuh2wzFgCg3cgKxj2skVHP6a~jsB0v6RGDjRZjZN2kAt514nPSdX2ZeFei0m1A__&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4")',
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
