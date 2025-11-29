import Ui from './Ui'
import useData from './useData'
/**
 * Test fetchers and dataHooks
 * @param  {} fetcher
 * @param  {} dataHook
 * @example
 * <TestDataHookDashboard fetcher={fetcher} />
 */
export default function TestDataHookDashboard(props) {
  const data = useData(props)

  return <Ui {...data} />
}
