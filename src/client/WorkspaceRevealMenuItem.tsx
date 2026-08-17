/**
 * The Workspace row-menu reveal entry: a platform-labelled row that opens the
 * workspace directory in the Host's native file manager (Explorer on Windows
 * and WSL, Finder on macOS, the desktop file manager on Linux). Hidden while
 * the Host reports no usable file manager (headless Linux).
 */
import { IconFolderOpenOutline16, MenuItemButton } from '@deepseek-ai/dsh-client-ui-primitives'
import type { HostDescriptionSource } from '@deepseek-ai/dsh-client-connection/client'
import type { InjectFace, OwnerOf, PropsLocale } from '@deepseek-ai/dsh-client-ui-slots'
import type { NS } from './locales.ts'

/** Injected business face: the open verb and the Host description source. */
export interface WorkspaceRevealInjected {
  /** Open one Host-resolvable path with the Host's native file manager. */
  openPath: (path: string) => void
  hooks: {
    /** Current generation's Host description (drives the platform label). */
    hostDescription: HostDescriptionSource
  }
}

/** Component props: the workspace row-menu owner share + injected face + locale seat. */
export type WorkspaceRevealProps =
  OwnerOf<'sidebar.workspaces.workspaceMenu'>
  & InjectFace<WorkspaceRevealInjected>
  & PropsLocale<typeof NS>

/**
 * Render one menu row that reveals the workspace directory.
 * @param props - workspace context, the open verb, the bound host description, and the locale seat.
 * @returns the row, or null when there is nothing to reveal to.
 */
export function WorkspaceRevealMenuItem({ cwd, onClose, openPath, useHostDescription, t }: WorkspaceRevealProps) {
  const fileManager = useHostDescription(description => description?.fileManager)
  if (cwd === undefined || fileManager === undefined || fileManager === 'none') return null
  const label = fileManager === 'finder'
    ? t('menu.revealInFinder')
    : fileManager === 'explorer'
      ? t('menu.revealInExplorer')
      : t('menu.openInFileManager')
  return (
    <MenuItemButton
      icon={<IconFolderOpenOutline16 />}
      label={label}
      onClick={() => { onClose(); openPath(cwd) }}
    />
  )
}
