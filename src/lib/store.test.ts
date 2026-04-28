import { describe, it, expect } from 'vitest'
import { useStore } from './store'

describe('useStore', () => {
  it('should have initial state isSidebarOpen as true', () => {
    const state = useStore.getState()
    expect(state.isSidebarOpen).toBe(true)
  })

  it('should toggle isSidebarOpen when toggleSidebar is called', () => {
    const initialState = useStore.getState().isSidebarOpen
    useStore.getState().toggleSidebar()

    expect(useStore.getState().isSidebarOpen).toBe(!initialState)

    // Toggle again
    useStore.getState().toggleSidebar()
    expect(useStore.getState().isSidebarOpen).toBe(initialState)
  })
})
