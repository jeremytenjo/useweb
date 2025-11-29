import FetchTester from '@useweb/fetch-tester'
import type { RequestProps } from '@useweb/use-fetch'

export type NextApiTesterProps = { name: string; payload?: RequestProps; port?: number }

export default function NextApiTester({
  name,
  payload,
  port = 3001,
}: NextApiTesterProps) {
  const url = `http://localhost:${port}/api/${name}`

  return <FetchTester url={url} payload={payload} />
}
