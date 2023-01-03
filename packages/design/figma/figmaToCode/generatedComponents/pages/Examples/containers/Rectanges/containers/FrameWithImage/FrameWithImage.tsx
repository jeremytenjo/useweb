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
            'url("https://s3-alpha-sig.figma.com/img/7eb5/b94f/0f094ff8702516fb9fcc88ddcf1c34a8?Expires=1673827200&Signature=kfadp4p4grrtv~ph0QHqYn7EuMqMd0oQOa13Nzq2zDQHa-FlTAfZJj-0k~9m2CLWvu9piPlCVGw~49wrFqcWwQASzgTvNz92XvUK5loecH~Qzn9qfer~dRn5vH1I~-xyU62ocjJYTLBjD7xeNDPz~viGt8-dqUBmUqjztTciT1iwGZOQCiU5oIEIDZACn5Bz-TWBL0T~1ytKWmIRb4qPfkP0TkRTiYHLHpnqm~~Ut1fMlYEBBJVZzMJy0iREu03GH~NgJJwSDv-~bTFnhOQ6BfytmhGlLCLsntxhwUHh3D8JwZ6fRu4PXc-VCOXb8RQLA~iYspJ1adorTLaBGXmCkA__&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4")',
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
