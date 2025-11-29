import TestDataHookDashboard from '../../../../../dataDisplay/TestDataHookDashboard'
import useGithub from '../..'

export default function GetRepos() {
  const github = useGithub()

  const fetcher = async () => {
    const res = await github.octokit.repos.listForAuthenticatedUser()

    return res
  }

  return <TestDataHookDashboard fetcher={fetcher} />
}
