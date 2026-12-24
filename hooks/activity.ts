const MAX_TASK = 60
const MAX_DETAIL = 32

const clip = (text: string, max: number) => {
  const letters = [...text]

  return letters.length > max ? `${letters.slice(0, max - 1).join('').trimEnd()}…` : text
}

/** The first line of a prompt, or undefined for one the person didn't type. */
export const taskFrom = (text: string): string | undefined => {
  const line = text.split('\n').map(part => part.trim()).find(part => part !== '')

  return line === undefined || line.startsWith('<') ? undefined : clip(line, MAX_TASK)
}

const fileName = (path: unknown) =>
  typeof path === 'string' ? clip(path.split(/[\\/]/).pop() ?? '', MAX_DETAIL) : 'a file'

/** A few plain words for a tool call. */
export const activityFrom = (call: { tool: string; [key: string]: unknown }): string => {
  switch (call.tool) {
    case 'Read':
      return `reading ${fileName(call.file_path)}`
    case 'Edit':
    case 'Write':
      return `writing ${fileName(call.file_path)}`
    case 'NotebookEdit':
      return `writing ${fileName(call.notebook_path)}`
    case 'Bash':
      return typeof call.description === 'string'
        ? clip(call.description, MAX_DETAIL)
        : 'running a command'
    case 'Grep':
    case 'Glob':
      return 'searching files'
    case 'WebSearch':
    case 'WebFetch':
      return 'looking on the web'
    case 'Agent':
      return 'working with a helper'
    case 'AskUserQuestion':
      return 'waiting for you'
    default:
      return clip(`using ${call.tool.split('__').pop()}`, MAX_DETAIL)
  }
}
