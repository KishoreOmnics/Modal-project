export const PROJECTS = [
  {
    id: 'om-1',
    name: 'OM-1',
    statistics: [
      { number: '12', label: 'Completed' },
      { number: '3', label: 'In Progress' },
      { number: '5', label: 'To Do' },
      { number: '20', label: 'Total Tasks' },
    ],
    tasks: {
      completed: [
        {
          name: 'Finalize report',
          createdBy: 'Amit',
          status: 'completed',
          assignees: [{ name: 'Priya', fallback: 'P' }],
          priority: 'High',
        },
      ],
      inProgress: [
        {
          name: 'Design dashboard',
          createdBy: 'Neha',
          status: 'in-progress',
          assignees: [
            { name: 'Raj', fallback: 'R' },
            { name: 'Karan', fallback: 'K' },
          ],
          priority: 'Medium',
        },

        {
          name: 'Design dashboard',
          createdBy: 'Neha',
          status: 'in-progress',
          assignees: [
            { name: 'Raj', fallback: 'R' },
            { name: 'Karan', fallback: 'K' },
          ],
          priority: 'Medium',
        },
      ],
      pending: [
        {
          name: 'Set up API',
          createdBy: 'Ravi',
          status: 'pending',
          assignees: [{ name: 'Megha', fallback: 'M' }],
          priority: 'Low',
        },
      ],
    },
  },
];
