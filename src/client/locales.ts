/** `workspaceReveal` namespace dictionaries. */

/** Dictionary namespace owned by this plugin. */
export const NS = 'workspaceReveal'

/** Simplified Chinese dictionary (the key-set source of truth). */
export const zh = {
  'menu.revealInExplorer': '在资源管理器中查看',
  'menu.revealInFinder': '在访达中查看',
  'menu.openInFileManager': '在文件管理器中打开',
}

/** English dictionary (same key set). */
export const en: Record<WorkspaceRevealKey, string> = {
  'menu.revealInExplorer': 'Show in File Explorer',
  'menu.revealInFinder': 'Show in Finder',
  'menu.openInFileManager': 'Open in File Manager',
}

/** Union of this namespace's dictionary keys. */
export type WorkspaceRevealKey = keyof typeof zh
