import React from 'react'
import Box from '@useweb/ui/Box'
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
    <Box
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
    </Box>
  )
}

const Image = () => {
  return (
    <Box
      data-id='Image'
      sx={{
        '& img': {
          width: '80px',
          height: '80px',
          borderWidth: '3px',
          borderStyle: 'solid',
          borderTop: 'undefinedpx solid rgba(62, 102, 223, 1)',
          borderRight: 'undefinedpx solid rgba(62, 102, 223, 1)',
          borderBottom: 'undefinedpx solid rgba(62, 102, 223, 1)',
          borderLeft: 'undefinedpx solid rgba(62, 102, 223, 1)',
          borderRadius: '200px',
        },
      }}
    >
      <UsewebImage
        src='https://s3-alpha-sig.figma.com/img/c210/a521/a2da38325c10379ffc5b1c2c3dfc57f1?Expires=1670198400&Signature=F7WupHkRST-yGBjc9VnTftkno9pOE7SdzWTpbXRVLHwN4jRTf8mlBc5si47yIMo7DapfQ-ijuVaJwKYK8bazvqDZ9nPget2fo8Io5hsM8nbfyUSY-jnr9lGyz~arVwD4fYx24v4jG1GPWwQneQCR0-x4ltgDaV4rmndJzCCPFZswz8rynGM6wwss3dY~PSsZMuLl3VHT38FanhJeXiTIwb6RGSY86HAKBCQLS~JCtyd5wFsOJ~0Hti4L9O60nOz-C5osqfUyuLQ7TXBBSbTFZ8c9gIEioRX~bm02SR2P72fU5JHLnZtBxlhnXpmQ8wjtZ6JPE4EFXuykVNFiUE~rKg__&Key-Pair-Id=APKAINTVSUGEWH5XD5UA'
        width={80}
        height={80}
        alt='Image'
        unoptimized
      />
    </Box>
  )
}
