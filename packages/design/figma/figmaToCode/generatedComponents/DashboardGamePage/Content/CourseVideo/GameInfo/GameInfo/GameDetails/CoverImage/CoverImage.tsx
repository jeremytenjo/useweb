import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebImage from '@useweb/ui/Image'

import Button from './Button/Button'

export default function CoverImage() {
  return (
    <Wrapper>
      <Background />
      <Button />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='CoverImage'
      sx={{
        display: 'grid',
        width: '162.31px',
        height: '268px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
      }}
    >
      {children}
    </Box>
  )
}

const Background = () => {
  return (
    <Box
      data-id='Background'
      sx={{
        '& img': {
          width: '161.97px',
          height: '267.23px',
          color: 'rgba(217, 217, 217, 1)',
          backgroundColor: 'rgba(217, 217, 217, 1)',
          borderRadius: '7.549295902252197px',
        },
      }}
    >
      <UsewebImage
        src='https://s3-alpha-sig.figma.com/img/b14e/673c/eba8811d8f95c3e86aad2902c412f087?Expires=1669593600&Signature=Ku7QWEbPfS869~oQu1LqaFnZbF8JaPWMPWaDL3vacsp3FfPF48HlXMkQ5Qsivz4M3QI5XAh5Tee36VQUoONWNegzRgcFI7ZNh7sWJcEIo9J0p9jAahN4m0x5cpk6dXW8~0MrGA7QBIMWVDl45wcqNhrhW36utS~Wkh6adQK-McZv3lvfwHQ8ysBF45UJY-eQ4IvrK2mzviTpa10dBMP1DEoKdK4cFJu7kA75qzGsEmEnahIXgmbFbdYyidwEgjk2nLsu60GiyPgjVMPpSzaVnugY94NmutggPhMl2hOTl7GZiiwtZ0nseJdtYuzxFkjhce~GLa9GYA-60p9leHlwNQ__&Key-Pair-Id=APKAINTVSUGEWH5XD5UA'
        width={161.97}
        height={267.23}
        alt='Background'
        unoptimized
      />
    </Box>
  )
}
