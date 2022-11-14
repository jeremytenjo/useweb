import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebImage from '@useweb/ui/Image'

import NameCompany1 from './NameCompany/NameCompany'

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
    <Box
      data-id='NameCompany'
      sx={{
        display: 'grid',
        width: '100%',
        height: '49.22px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '9.229042053222656px',
        alignItems: 'center',
        alignContent: 'center',
      }}
    >
      {children}
    </Box>
  )
}

const Image = () => {
  return (
    <Box
      data-id='Image'
      sx={{
        '& img': {
          width: '49.22px',
          height: '49.22px',
          borderColor: 'rgba(62, 102, 223, 1)',
          borderWidth: '1.845808506011963px',
          borderRadius: '123.05389404296875px',
        },
      }}
    >
      <UsewebImage
        src='https://s3-alpha-sig.figma.com/img/89ea/96b9/7471836c23f067955099af85f5f9056e?Expires=1669593600&Signature=TlcQeO8ixAuhxfhjRJ3lHNKpGUnXqOLfNsu6ZDAxti2i7n51d6t4eBZ3Zk-AM~7mB59Z39TbYQjg415VjUKifiM5zg9usPDkJm6blbFpCV8we5DhTfFrnzR8B~0Uh0~fqmcEB7yPz3X6mmxm-p9PBDwwaoye1CM8~qCDEvNvTyKqazBkai6W4AyPEKrfUA~C6wWuItLVicYA-B98ksANMYwjyh95proLQmtULg0eG0IQ6JhFGLkME0GA8rGQvbB-QJxWfnq3uCK09qwGwFV8COMV6y3w8eZ2XM2ihvrYBONwONup~sMYJc9lss1ZjsojXX037OeGxh~zZ-QbMK~x4Q__&Key-Pair-Id=APKAINTVSUGEWH5XD5UA'
        width={49.22}
        height={49.22}
        alt='Image'
        unoptimized
      />
    </Box>
  )
}
