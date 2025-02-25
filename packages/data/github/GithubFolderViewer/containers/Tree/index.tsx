import React from 'react'

import FileTree from '../../../../../dataDisplay/FileTree'
import useGithubFolderViewerProps from '../../DataProvider/useGithubFolderViewerProps'
import useGithubFolderViewerData from '../../DataProvider/useGithubFolderViewerData'

import Options from './Options'
import Styles from './styles'

export default function Tree() {
  const props = useGithubFolderViewerProps()
  const data = useGithubFolderViewerData()

  let filtered = data.storyFiles.sort((a, b) => {
    return a.name < b.name ? -1 : 1
  })
  filtered = filtered.sort((file) => {
    return file.type === 'directory' ? -1 : 0
  })

  const onFileSelected = (selectedFile) => {
    data.onFileSelect(selectedFile)
  }

  return (
    <Styles>
      {data.errorFetching && <p style={{ color: 'red' }}>Error Fetching Github Data</p>}

      {data.fetchingStories && 'Loading...'}

      {!data.errorFetching && !data.fetchingStories && (
        <>
          <Options />
          <FileTree
            onFileSelected={onFileSelected}
            files={{
              id: 'root',
              name: props.title,
              files: filtered,
            }}
          />
        </>
      )}
    </Styles>
  )
}
