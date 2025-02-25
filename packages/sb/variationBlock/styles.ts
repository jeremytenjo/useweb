import styled from 'styled-components'

export const Wrapper = styled.section`
  display: grid;
  grid-gap: 10px;
  align-content: start;
`

export const Title = styled.span`
  font-family: monospace;
  color: ${({ titleColor }) => {
    return titleColor
  }};
`

export const Content = styled.main`
  background-color: ${({ background, color }) => {
    return background ? color : 'transparent'
  }};
  border-radius: 5px;
  padding: 10px 0;
  width: fit-content;
`
