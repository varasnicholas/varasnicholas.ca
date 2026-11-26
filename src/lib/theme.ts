import { track } from './analytics'
import { useSyncExternalStore } from 'react'

const listeners = new Set<() => void>()
const isDark = () => document.documentElement.classList.contains('dark')

export function toggleTheme() {
  const dark = !isDark()

  // Switch every element at once: colour transitions are turned off for the instant of the
  // swap, otherwise buttons and links fade to the new theme while everything else snaps.
  const freeze = document.createElement('style')
  freeze.textContent = '*,*::before,*::after{transition:none!important}'
  document.head.appendChild(freeze)

  document.documentElement.classList.toggle('dark', dark)

  // Force the new colours to be applied before transitions are allowed again.
  void window.getComputedStyle(document.body).backgroundColor
  requestAnimationFrame(() => requestAnimationFrame(() => freeze.remove()))
  try {
    localStorage.setItem('theme', dark ? 'dark' : 'light')
  } catch {
    /* storage unavailable - theme just won't persist */
  }
  listeners.forEach((l) => l())
  track('theme_changed', { theme: dark ? 'dark' : 'light' })
}

export function useIsDark() {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l)
      return () => listeners.delete(l)
    },
    isDark,
    () => true,
  )
}
