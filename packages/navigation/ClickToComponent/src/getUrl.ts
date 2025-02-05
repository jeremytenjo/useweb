interface GetUrlParams {
  editor: string
  pathToSource: string
}

export function getUrl({ editor, pathToSource }: GetUrlParams): string {
  // Fix https://github.com/microsoft/vscode/issues/197319
  if (pathToSource[0] === '/') {
    return `${editor}://file${pathToSource}`
  }

  return `${editor}://file/${pathToSource}`
}
