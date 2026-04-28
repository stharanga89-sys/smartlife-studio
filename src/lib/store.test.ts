import { describe, it, expect } from 'vitest'
import { useStore } from './store'

describe('useStore', () => {
  it('should initialize with isSidebarOpen as true', () => {
    expect(useStore.getState().isSidebarOpen).toBe(true)
  })

  it('should toggle isSidebarOpen when toggleSidebar is called', () => {
    // Initial state is true
    expect(useStore.getState().isSidebarOpen).toBe(true)

    // Call toggleSidebar
    useStore.getState().toggleSidebar()

    // State should now be false
    expect(useStore.getState().isSidebarOpen).toBe(false)

    // Call toggleSidebar again
    useStore.getState().toggleSidebar()

    // State should now be true again
    expect(useStore.getState().isSidebarOpen).toBe(true)
  })
})
