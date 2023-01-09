import React from 'react'
import UsewebBox from '@useweb/ui/Box'
import UsewebButton from '@useweb/ui/Button'
import UsewebImage from '@useweb/ui/Image'

export type CtasProps = any

export default function Ctas() {
  return (
    <Wrapper>
      <UsewebButton name='Button'>Dashboard</UsewebButton>
      <Ellipse_25 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox
      data-id='Ctas'
      sx={{
        display: 'grid',
        width: '200px',
        height: '50px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '20px',
        alignItems: 'center',
        alignContent: 'center',
        justifyContent: 'center',
      }}
    >
      {children}
    </UsewebBox>
  )
}

const Ellipse_25 = () => {
  return (
    <UsewebBox
      data-id='Ellipse_25'
      sx={{
        '& img': { width: '50px', height: '50px' },
      }}
    >
      <UsewebImage
        src='https://s3-alpha-sig.figma.com/img/66fe/7622/ad3e5b6857f0526861ab10d633fcd3a5?Expires=1674432000&Signature=ecKi0b-r0Jd1FjvjvxplrZ~ISC4fOOVojosh-JWdUxi9cKDlNqbg-0hGtwu7BNpw20cOcCPpdtug5NBCNmKN88xgEaM18aJhUFeZQ7H8hYjqV6rWIG0h4UFoONxwtw6imKl7jssUbrxa2Zm3QEggWMORuIghXui3WV0hZ5isT0FzNNa8Cv-fmdhIElztloscvv~pSaZ4bh-kf0OgNZKlwwPOzOMMo-c~8TEaFda6Gd9tP3b~CtejNvDSy4sILL7vT-fg8KFQ3yCKQXFuKivgnh6z7RQmkz0p6Q6oYadbR7a6b~n0NyX42KoXN8dXO~8F270xA7bY760f5IIubGD8QQ__&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4'
        width={50}
        height={50}
        alt='Ellipse_25'
        unoptimized
      />
    </UsewebBox>
  )
}
