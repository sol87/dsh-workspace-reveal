/**
 * Workspace reveal plugin, browser half: registers one platform-labelled row
 * into the Workspace row-menu slot (`sidebar.workspaces.workspaceMenu`)
 * declared by ui-workspace. The row opens the workspace directory through
 * `ctx.workspaces.openPath`, whose Host implementation already translates WSL
 * paths to the Windows desktop and dispatches Finder / Explorer / xdg-open.
 */
import type { ConnectionHandle } from '@deepseek-ai/dsh-client-connection/client'
import type { ClientContext } from '@deepseek-ai/dsh-client-runtime/client'
// Type-only: pulls the locale plugin's Context merge (ctx.locale).
import type {} from '@deepseek-ai/dsh-client-locale/client'
// Type-only: pulls the 'sidebar.workspaces.workspaceMenu' SlotMap declaration.
import type {} from '@deepseek-ai/dsh-client-ui-workspace/client'
import { WorkspaceRevealMenuItem, type WorkspaceRevealInjected } from './WorkspaceRevealMenuItem.tsx'
import { en, NS, zh, type WorkspaceRevealKey } from './locales.ts'

export type { WorkspaceRevealInjected, WorkspaceRevealProps } from './WorkspaceRevealMenuItem.tsx'
export type { WorkspaceRevealKey } from './locales.ts'

declare module '@deepseek-ai/dsh-client-ui-slots' {
  interface LocaleNamespaceMap {
    /** The workspace reveal row's copy. */
    workspaceReveal: WorkspaceRevealKey
  }
}

/** Required services (slots for registration, workspaces for the open verb, connection for the label). */
export const inject = ['slots', 'workspaces', 'connection', 'locale']

/**
 * Register the reveal row and its dictionaries once the workspace row-menu
 * slot declaration is on the ledger.
 * @param ctx - client root context.
 */
export function apply(ctx: ClientContext): void {
  ctx.effect(() => ctx.locale.register(NS, { zh, en }), 'ui-workspace-reveal: dictionaries')

  const connection = ctx.get('connection') as ConnectionHandle
  const injected = (): WorkspaceRevealInjected => ({
    openPath: (path) => {
      // Native open failures stay silent in the row menu: the OS surfaces its
      // own error when the directory is unusable, mirroring the chat file opener.
      void ctx.workspaces.openPath(path).catch(() => {})
    },
    hooks: { hostDescription: connection.hostDescription },
  })

  ctx.slots.inject('sidebar.workspaces.workspaceMenu', () => ctx.slots.register(
    {
      name: 'sidebar.workspaces.workspaceMenu',
      id: 'reveal',
      order: 0,
      locale: NS,
      inject: injected,
    },
    WorkspaceRevealMenuItem,
  ))
}
