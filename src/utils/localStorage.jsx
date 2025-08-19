const employees = [
  {
    "id": 1,
    "firstname": "Aarav",
    "email": "employee1@company.com",
    "password": "123",
    "taskSummary": {
      "active": 1,
      "newTask": 1,
      "completed": 1,
      "failed": 1
    },
    "tasks": [
      {
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false,
        "title": "Fix login bug",
        "description": "Resolve the login issue for new users.",
        "date": "2025-08-18",
        "category": "Development"
      },
      {
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false,
        "title": "Team meeting",
        "description": "Attend weekly team sync meeting.",
        "date": "2025-08-15",
        "category": "Meeting"
      },
      {
        "active": false,
        "newTask": false,
        "completed": false,
        "failed": true,
        "title": "Write documentation",
        "description": "Prepare project setup documentation.",
        "date": "2025-08-10",
        "category": "Documentation"
      }
    ]
  },
  {
    "id": 2,
    "firstname": "Vihaan",
    "email": "employee2@company.com",
    "password": "123",
    "taskSummary": {
      "active": 2,
      "newTask": 0,
      "completed": 1,
      "failed": 0
    },
    "tasks": [
      {
        "active": true,
        "newTask": false,
        "completed": false,
        "failed": false,
        "title": "UI Enhancement",
        "description": "Improve dashboard UI components.",
        "date": "2025-08-17",
        "category": "Design"
      },
      {
        "active": true,
        "newTask": false,
        "completed": false,
        "failed": false,
        "title": "Optimize queries",
        "description": "Database query optimization for reports.",
        "date": "2025-08-16",
        "category": "Database"
      },
      {
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false,
        "title": "Code review",
        "description": "Review team pull requests.",
        "date": "2025-08-12",
        "category": "Development"
      }
    ]
  },
  {
    "id": 3,
    "firstname": "Ishita",
    "email": "employee3@company.com",
    "password": "123",
    "taskSummary": {
      "active": 0,
      "newTask": 2,
      "completed": 1,
      "failed": 1
    },
    "tasks": [
      {
        "active": false,
        "newTask": true,
        "completed": false,
        "failed": false,
        "title": "Marketing strategy",
        "description": "Plan Q3 marketing campaigns.",
        "date": "2025-08-20",
        "category": "Marketing"
      },
      {
        "active": false,
        "newTask": true,
        "completed": false,
        "failed": false,
        "title": "Client proposal",
        "description": "Draft new proposal for client.",
        "date": "2025-08-21",
        "category": "Business"
      },
      {
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false,
        "title": "Presentation",
        "description": "Deliver sales presentation.",
        "date": "2025-08-11",
        "category": "Sales"
      },
      {
        "active": false,
        "newTask": false,
        "completed": false,
        "failed": true,
        "title": "Bug testing",
        "description": "QA testing for release.",
        "date": "2025-08-09",
        "category": "Testing"
      }
    ]
  },
  {
    "id": 4,
    "firstname": "Kabir",
    "email": "employee4@company.com",
    "password": "123",
    "taskSummary": {
      "active": 1,
      "newTask": 1,
      "completed": 2,
      "failed": 0
    },
    "tasks": [
      {
        "active": true,
        "newTask": false,
        "completed": false,
        "failed": false,
        "title": "API Integration",
        "description": "Integrate third-party APIs.",
        "date": "2025-08-18",
        "category": "Development"
      },
      {
        "active": false,
        "newTask": true,
        "completed": false,
        "failed": false,
        "title": "Write unit tests",
        "description": "Add missing unit tests.",
        "date": "2025-08-19",
        "category": "Testing"
      },
      {
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false,
        "title": "Security audit",
        "description": "Perform system security audit.",
        "date": "2025-08-12",
        "category": "Security"
      },
      {
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false,
        "title": "Deploy update",
        "description": "Deploy new release to production.",
        "date": "2025-08-14",
        "category": "Deployment"
      }
    ]
  },
  {
    "id": 5,
    "firstname": "Meera",
    "email": "employee5@company.com",
    "password": "123",
    "taskSummary": {
      "active": 0,
      "newTask": 1,
      "completed": 1,
      "failed": 2
    },
    "tasks": [
      {
        "active": false,
        "newTask": true,
        "completed": false,
        "failed": false,
        "title": "Customer feedback",
        "description": "Collect survey responses.",
        "date": "2025-08-22",
        "category": "Support"
      },
      {
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false,
        "title": "Training session",
        "description": "Conduct training for interns.",
        "date": "2025-08-15",
        "category": "HR"
      },
      {
        "active": false,
        "newTask": false,
        "completed": false,
        "failed": true,
        "title": "Feature research",
        "description": "Research competitor features.",
        "date": "2025-08-10",
        "category": "Research"
      },
      {
        "active": false,
        "newTask": false,
        "completed": false,
        "failed": true,
        "title": "Server maintenance",
        "description": "Perform server updates.",
        "date": "2025-08-08",
        "category": "IT"
      }
    ]
  }
];

const admin = {
  "id": 101,
  "firstname": "Arjun",
  "email": "admin@company.com",
  "password": "123"
};


export const setLocalStorage=()=>{
    localStorage.setItem('employees',JSON.stringify(employees))
    localStorage.setItem('admin',JSON.stringify(admin))
}

export const getLocalStorage=()=>{
    const employees=JSON.parse(localStorage.getItem('employees'));
    const admin=JSON.parse(localStorage.getItem('admin'));
    return{employees,admin}
}
