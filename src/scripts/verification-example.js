export const requirements = {
  R1: {
    title: 'Export filtered records',
    rule: 'WHEN a user exports filtered records, the service SHALL include only the selected records.',
    scenarios: [
      { id: 'SC0001', name: 'Export 20 selected records', given: 'a filter selects 20 of 100 records', when: 'the user exports CSV', then: 'the CSV file contains exactly the 20 selected records' }
    ]
  },
  R2: {
    title: 'Export selected columns',
    rule: 'WHEN a user selects export columns, the service SHALL include only those columns.',
    scenarios: [
      { id: 'SC0002', name: 'Export two selected columns', given: 'the user selects Name and Date', when: 'the user exports CSV', then: 'the CSV file has only the Name and Date columns' }
    ]
  }
};
