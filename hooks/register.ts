import type { Register } from 'claude-code'

import { activityFrom, taskFrom } from './activity'
import { COLORS, LOOK } from './look'

const QUIET = '🌙 All quiet in the treehouse'

export const register: Register = on => {
  let task: string | undefined

  on('session.start', async ($, e, next) => {
    $.ui.status(QUIET)

    try {
      const set = await $.theme.set(LOOK)

      if (!set.isDrawn) {
        $.ui.log(set.reason)
      }
    } catch (error) {
      // An app that doesn't take message styles still gets the colors.
      $.ui.log(String(error))
      await $.theme.set(COLORS)
    }

    return next(e)
  })

  on('turn.start', ($, e, next) => {
    if (e.agentId === undefined) {
      task = taskFrom(e.text) ?? task
      $.ui.status(`🏮 ${task ?? 'Working'} · thinking`)
    }

    return next(e)
  })

  on('tool.call', ($, e, next) => {
    // A helper's own calls would make the line flicker.
    if (e.agentId === undefined) {
      $.ui.status(`🏮 ${task ?? 'Working'} · ${activityFrom(e)}`)
    }

    return next(e)
  })

  on('turn.complete', ($, e, next) => {
    if (e.agentId === undefined) {
      const ending = e.reason === 'answer' ? 'done' : 'stopped'
      $.ui.status(task === undefined ? QUIET : `🌙 ${task} · ${ending}`)
    }

    return next(e)
  })
}
