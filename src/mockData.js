export const mockData = {
  viewport_thresholds: {
    l1_fade_out: 1000,
    l2_fade_in: 1000,
    l2_fade_out: 2000,
    l3_fade_in: 2000
  },
  l1_topology: {
    initial: [38, 27, 43, 3, 9, 82, 10],
    levels: [
      [[38, 27, 43, 3, 9, 82, 10]],
      [[38, 27, 43, 3], [9, 82, 10]],
      [[38, 27], [43, 3], [9, 82], [10]]
    ]
  },
  l2_source_code: {
    language: 'java',
    lines: [
      { line: 1, content: 'public void merge(int[] arr, int l, int m, int r) {' },
      { line: 2, content: '    int n1 = m - l + 1;' },
      { line: 3, content: '    int n2 = r - m;' },
      { line: 4, content: '    int[] L = new int[n1];' },
      { line: 5, content: '    int[] R = new int[n2];' },
      { line: 6, content: '    for (int i = 0; i < n1; ++i) L[i] = arr[l + i];' },
      { line: 7, content: '    for (int j = 0; j < n2; ++j) R[j] = arr[m + 1 + j];' },
      { line: 8, content: '    int i = 0, j = 0, k = l;' },
      { line: 9, content: '    while (i < n1 && j < n2) {' },
      { line: 10, content: '        if (L[i] <= R[j]) {' },
      { line: 11, content: '            arr[k] = L[i];' },
      { line: 12, content: '            i++;' },
      { line: 13, content: '        } else {' },
      { line: 14, content: '            arr[k] = R[j];' },
      { line: 15, content: '            j++;' },
      { line: 16, content: '        }' },
      { line: 17, content: '        k++;' },
      { line: 18, content: '    }' },
      { line: 19, content: '}' }
    ]
  },
  l3_memory_snapshots: [
    {
      step: 0,
      activeLine: 8,
      note: 'Initialize merge pointers i, j, k before entering the compare loop.',
      pointers: { i: 0, j: 0, k: 0 },
      arrays: {
        leftArray: [27, 38, 43],
        rightArray: [3, 9, 10, 82],
        mergedArray: [0, 0, 0, 0, 0, 0, 0]
      }
    },
    {
      step: 1,
      activeLine: 9,
      note: 'Enter while-loop guard: both sub-arrays still have remaining elements.',
      pointers: { i: 0, j: 0, k: 0 },
      arrays: {
        leftArray: [27, 38, 43],
        rightArray: [3, 9, 10, 82],
        mergedArray: [0, 0, 0, 0, 0, 0, 0]
      }
    },
    {
      step: 2,
      activeLine: 14,
      note: 'Condition fails (L[i] > R[j]); copy rightArray[j] into mergedArray[k].',
      pointers: { i: 0, j: 0, k: 0 },
      arrays: {
        leftArray: [27, 38, 43],
        rightArray: [3, 9, 10, 82],
        mergedArray: [3, 0, 0, 0, 0, 0, 0]
      }
    },
    {
      step: 3,
      activeLine: 15,
      note: 'Advance j pointer after consuming one value from rightArray.',
      pointers: { i: 0, j: 1, k: 1 },
      arrays: {
        leftArray: [27, 38, 43],
        rightArray: [3, 9, 10, 82],
        mergedArray: [3, 0, 0, 0, 0, 0, 0]
      }
    },
    {
      step: 4,
      activeLine: 14,
      note: 'Repeat compare-and-write: next smallest value is still from rightArray.',
      pointers: { i: 0, j: 1, k: 1 },
      arrays: {
        leftArray: [27, 38, 43],
        rightArray: [3, 9, 10, 82],
        mergedArray: [3, 9, 0, 0, 0, 0, 0]
      }
    },
    {
      step: 5,
      activeLine: 15,
      note: 'j moves forward again; rightArray progress is now two elements consumed.',
      pointers: { i: 0, j: 2, k: 2 },
      arrays: {
        leftArray: [27, 38, 43],
        rightArray: [3, 9, 10, 82],
        mergedArray: [3, 9, 0, 0, 0, 0, 0]
      }
    },
    {
      step: 6,
      activeLine: 14,
      note: 'Third write from rightArray completes current visible merge progression.',
      pointers: { i: 0, j: 2, k: 2 },
      arrays: {
        leftArray: [27, 38, 43],
        rightArray: [3, 9, 10, 82],
        mergedArray: [3, 9, 10, 0, 0, 0, 0]
      }
    }
  ]
};
