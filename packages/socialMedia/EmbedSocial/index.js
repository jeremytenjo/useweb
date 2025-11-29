import { defaultProps } from './props'
import Ui from './Ui'
import useData from './useData'

export default function EmbedSocial(props) {
  const data = useData(props)
  return <Ui props={props} {...data} />
}

EmbedSocial.defaultProps = defaultProps
