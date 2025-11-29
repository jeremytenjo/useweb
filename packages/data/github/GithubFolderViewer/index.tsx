import FilePreview from './containers/FilePreview'
import Tree from './containers/Tree'
import DataProvider from './DataProvider'
import Styles from './styles'

/**
 * @param {{
 * owner: string
 * repo: string
 * githubFolderUrl: string
 * title: string
 * githubLink: string
 * onDownloadAllFiles: function
 * onFetchedStories: function
 * }} props
 *
 * @example
 * <GithubFolderViewer owner='jeremytenjo' repo='tenjo-apps' githubFolderUrl='lib/src/dataDisplay/Avatar' />
 */
export default function GithubFolderViewer(props) {
  return (
    <DataProvider props={props}>
      <Styles>
        <Tree />
        <FilePreview />
      </Styles>
    </DataProvider>
  )
}

GithubFolderViewer.defaultProps = {
  onDownloadAllFiles: () => {
    return null
  },
  onFetchedStories: () => {
    return null
  },
}
