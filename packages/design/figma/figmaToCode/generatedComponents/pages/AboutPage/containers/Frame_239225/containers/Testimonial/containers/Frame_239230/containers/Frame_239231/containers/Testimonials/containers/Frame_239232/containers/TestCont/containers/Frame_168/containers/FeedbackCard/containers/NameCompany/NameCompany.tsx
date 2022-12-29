import React from 'react'
import UsewebBox from '@useweb/ui/Box'
import UsewebImage from '@useweb/ui/Image'

import NameCompany1 from './containers/NameCompany/NameCompany'

export default function NameCompany() {
  return (
    <Wrapper>
      <Image />
      <NameCompany1 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox
      data-id='NameCompany'
      sx={{
        display: 'grid',
        width: '100%',
        height: '80px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '15px',
        alignItems: 'center',
        alignContent: 'center',
      }}
    >
      {children}
    </UsewebBox>
  )
}

const Image = () => {
  return (
    <UsewebBox
      data-id='Image'
      sx={{
        '& img': {
          width: '80px',
          height: '80px',
          borderWidth: '3px',
          borderStyle: 'solid',
          borderColor: 'rgba(62, 102, 223, 1)',
          borderRadius: '200px',
        },
      }}
    >
      <UsewebImage
        src='https://s3-alpha-sig.figma.com/img/c210/a521/a2da38325c10379ffc5b1c2c3dfc57f1?Expires=1673222400&Signature=ZXiqEmShCYEeT5yZhDGepROcdcnbOA6jxCabmQR9FNlVK9J4YMk6LkGOQmqOZBCtn-d~PYHhXMC681rwjmVaQjTvwq9XnzPPMKZ5E5D73R2fb1WrCXntpk0t0BhOImrlTOzao4btCyCIg~oc1cCW-67C0NqzvsnfWkgUb4ToyW787AhF32Lw-OBTW6WQquq5Mk9NT-Kh3h6-420WG5ZbHuYSrXhOlCNptxG33B7w9KTUPNhMKUIixyWbkBR8WXgbHX2nnvb1gUDD8bVhxHb9f5iKXwAtDxaqKu~AVxAhjGt4kiSZM~~JEWcwF-9te3PwRABPktcQEUFKz~XGni1-BQ__&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4'
        width={80}
        height={80}
        alt='Image'
        unoptimized
      />
    </UsewebBox>
  )
}
