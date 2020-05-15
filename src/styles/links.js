import styled from 'styled-components'
import { Link } from 'react-router-dom'

import colors from './colors'

const InternalLink = styled(Link)`
  color: ${colors.blue};
  text-decoration: none;

  &:hover,
  &:active {
    text-decoration: underline;
  }
`
const HomeLink = styled(Link)`
  color: ${colors.white};
  text-decoration: none;
  font-size: 1.2rem;
`

export {
  InternalLink,
  HomeLink,
}
