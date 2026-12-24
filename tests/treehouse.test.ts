import { expect, test } from 'claude-code/testing'

import { activityFrom, taskFrom } from '../hooks/activity'
import { checkColors } from '../hooks/make-colors.js'
import { problems, theme } from '../hooks/look'

test('the look paints', () => {
  expect(problems.filter(line => line.startsWith("Desktop won't paint"))).toEqual([])
  expect(checkColors(theme).filter(line => line.startsWith("Desktop won't paint"))).toEqual([])
})

test('the look is set and the status follows the work', async ($, on) => {
  const lines: (string | undefined)[] = []
  const looks: unknown[] = []
  on('ui.status', (_, e) => {
    lines.push(e.text)
    return { value: undefined }
  })
  on('theme.set', (_, e) => {
    looks.push(e)
    return { value: { isDrawn: true, requestId: 'look' } }
  })
  on('session.start', (_, e) => ({ cwd: e.cwd }))
  on('turn.start', (_, e) => ({ turnId: e.turnId }))
  on('tool.call', () => ({ result: {} }))
  on('turn.complete', (_, e) => ({ text: e.answer }))

  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })
  await $.turn.start({ text: 'Fix the ladder\nplease', turnId: 't1' })
  await $.tool.call({ tool: 'Read', file_path: '/src/ladder.ts' })
  await $.turn.complete({ answer: 'ok', isAborted: false, turnId: 't1', reason: 'answer', durationMs: 1 })

  expect(looks.length).toBe(1)
  expect(lines).toEqual([
    '🌙 All quiet in the treehouse',
    '🏮 Fix the ladder · thinking',
    '🏮 Fix the ladder · reading ladder.ts',
    '🌙 Fix the ladder · done',
  ])
})

test('words are short and plain', () => {
  expect(taskFrom('<task-notification>x')).toBe(undefined)
  expect(taskFrom('  \n')).toBe(undefined)
  expect([...(taskFrom('a'.repeat(200)) ?? '')].length).toBe(60)
  expect(activityFrom({ tool: 'mcp__Gmail__search_threads' })).toBe('using search_threads')
})
