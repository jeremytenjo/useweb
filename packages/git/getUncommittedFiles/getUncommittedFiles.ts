import { execSync } from 'child_process'

export default function getUncommittedFiles() {
  const command = 'git ls-files --modified --others --exclude-standard'

  try {
    const output = execSync(command).toString()
    const unCommittedFiles = output.split('\n').filter((file) => { return file.trim() !== '' })

    return { unCommittedFiles }
  } catch (error) {
    throw new Error('Failed to get changed files', {
      cause: {
        publicErrorMessage: 'Failed to get changed files',
        error,
        command,
      },
    })
  }
}
