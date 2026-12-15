import reducer, { clearMoodState, loadMoodHistory } from '../store/moodSlice.js'
test('loads mood history and clears on reset', () => {
  let state = reducer(undefined, loadMoodHistory.pending('request', 'user'))
  state = reducer(state, loadMoodHistory.fulfilled({ userId: 'user', history: [{ mood: 'happy' }] }, 'request', 'user'))
  expect(state.history).toEqual([{ mood: 'happy' }])
  expect(reducer(state, clearMoodState()).history).toEqual([])
})
