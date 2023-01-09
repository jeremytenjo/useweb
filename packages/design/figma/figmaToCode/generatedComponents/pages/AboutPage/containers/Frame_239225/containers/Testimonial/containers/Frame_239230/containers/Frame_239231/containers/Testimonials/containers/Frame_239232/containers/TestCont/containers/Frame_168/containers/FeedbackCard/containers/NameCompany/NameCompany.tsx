import React from 'react'
import UsewebBox from '@useweb/ui/Box'
import UsewebImage from '@useweb/ui/Image'

export type NameCompanyProps = any

export default function NameCompany() {
  return (
    <Wrapper>
      <Image />
      <NameCompany />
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
        src='https://s3-alpha-sig.figma.com/img/c210/a521/a2da38325c10379ffc5b1c2c3dfc57f1?Expires=1674432000&Signature=d9C8VJ9bbj4tapSxs~u1Ueh7lf~lN1fMj8C4AsgYaAr~56u2el4AIinJkawODieIBIONC7hxTQDjyqCjs5UzEBgSjWBnyL3FCg87XYbJA-9I6jM1D4iWFpLAaB5jCOXDX5pmP8Vpjc45U7CRKZuJky9XLdbjI28VH-cXXic7wcjcOp6~VgDFuPD0zu3bdl4mjXfqx4BL0b6RJ0DpbUGsA9TUKJlVdCuHNgHP0khwIpYpvNLrzyyCsk40NBHBz3tjPqAddEVCQFP19qHWciW8etYeoNwsFBn48LA3qdJ3DOQNmN9kKp9OFSDxMybG64607ELyDR593t273EtnPew1Bg__&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4'
        width={80}
        height={80}
        alt='Image'
        unoptimized
      />
    </UsewebBox>
  )
}
