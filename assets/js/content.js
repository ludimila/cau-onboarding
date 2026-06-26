export const STAGES = [
  {
    id: 'welcome',
    title: 'Welcome and mission',
    type: 'explanation',
    body: [
      'The Coding Academy UnB (CAU) is a joint initiative between Universidade de Brasilia, Instituto Eldorado, and the Apple Developer Academy.',
      'Its goal is to teach Apple MLX, a machine learning framework, through Specification-Driven Development (SDD).',
      'The team works in weekly sprints toward an end-of-June MVP.'
    ],
    questions: [
      {
        id: 'q-mission',
        prompt: 'What is the primary goal of the project?',
        options: [
          'Teach Apple MLX through Specification-Driven Development',
          'Build a commercial subtitle product for the App Store',
          'Replace Jira with a custom tracker',
          'Train large language models from scratch'
        ],
        answerIndex: 0
      }
    ]
  },
  {
    id: 'tracks',
    title: 'Delivery tracks',
    type: 'explanation',
    body: [
      'The project has three delivery tracks.',
      'SDD Tool Selection: a benchmark comparing GitHub Spec Kit and OpenSpec by recreating a known proof of concept with each tool to decide which the team adopts.',
      'MLX-Sam PoC: SAM (Segment Anything Model) image segmentation served from Python through FastAPI and integrated into a Swift app. It is also called the SAM Segmentation App.',
      'White Paper: a comparison of Specification-Driven Development versus unstructured vibe coding.',
      'The foundational PoC is the Legendador (Video Captioner), a macOS subtitle app built from scratch with SDD. It is now the common workload for the tool benchmark.'
    ],
    questions: [
      {
        id: 'q-workload',
        prompt: 'Which proof of concept is the shared workload for the tool benchmark?',
        options: [
          'The Legendador (Video Captioner)',
          'The SAM Segmentation App',
          'The White Paper',
          'The Foundation epic'
        ],
        answerIndex: 0
      },
      {
        id: 'q-track-count',
        prompt: 'How many delivery tracks does the project have?',
        options: ['Two', 'Three', 'Four', 'Five'],
        answerIndex: 1
      }
    ]
  },
  {
    id: 'stack',
    title: 'Technology stack',
    type: 'reference',
    body: [
      'Apps are built with Swift and SwiftUI.',
      'Model work uses the Apple Foundation Models Framework, MLX Swift, and Core ML for model integration.',
      'The SAM server is written in Python with FastAPI.',
      'Ollama runs local MLX models.',
      'AI-assisted development uses Claude Code with reusable Skills and CLAUDE.md files.'
    ],
    questions: [
      {
        id: 'q-local-models',
        prompt: 'Which tool runs local MLX models?',
        options: ['Ollama', 'FastAPI', 'Core ML', 'SwiftUI'],
        answerIndex: 0
      },
      {
        id: 'q-sam-server',
        prompt: 'What serves the SAM segmentation model?',
        options: ['Python with FastAPI', 'Swift with SwiftUI', 'Ollama', 'Core ML'],
        answerIndex: 0
      }
    ]
  },
  {
    id: 'sdd',
    title: 'Specification-Driven Development',
    type: 'explanation',
    body: [
      'SDD treats a structured, version-controlled specification as the source of truth, not the code.',
      'The order of work is spec first, plan second, tasks third, code last.',
      'When requirements change, you edit the spec and regenerate, rather than patching the code directly.',
      'This contrasts with unstructured vibe coding, which drifts from intent and decays as a project grows.'
    ],
    questions: [
      {
        id: 'q-sdd-truth',
        prompt: 'In SDD, what is the source of truth?',
        options: [
          'The version-controlled specification',
          'The compiled binary',
          'The Jira board',
          'The code comments'
        ],
        answerIndex: 0
      },
      {
        id: 'q-sdd-order',
        prompt: 'What is the correct order of work in SDD?',
        options: [
          'Spec, plan, tasks, code',
          'Code, tasks, plan, spec',
          'Plan, code, spec, tasks',
          'Tasks, code, spec, plan'
        ],
        answerIndex: 0
      }
    ]
  },
  {
    id: 'diataxis',
    title: 'Documentation with Diataxis',
    type: 'explanation',
    body: [
      'Documentation follows the Diataxis framework.',
      'Each page is labeled with one of four types: tutorial, how-to, reference, or explanation.',
      'The folder structure is project-first: content is grouped by proof of concept first, then labeled by Diataxis type.',
      'Filing rule: when you are unsure where something belongs, group by PoC first, then label by Diataxis type.'
    ],
    questions: [
      {
        id: 'q-diataxis-types',
        prompt: 'Which set lists the four Diataxis types?',
        options: [
          'Tutorial, how-to, reference, explanation',
          'Draft, review, final, archive',
          'Frontend, backend, server, client',
          'Spec, plan, tasks, code'
        ],
        answerIndex: 0
      },
      {
        id: 'q-filing',
        prompt: 'When unsure where a page belongs, what do you do first?',
        options: [
          'Group by proof of concept',
          'Sort alphabetically',
          'Label by Diataxis type',
          'Ask in Jira'
        ],
        answerIndex: 0
      }
    ]
  },
  {
    id: 'jira',
    title: 'Tracking in Jira',
    type: 'reference',
    body: [
      'The Jira project key is CAU on da-ecps.atlassian.net.',
      'Workflow statuses are To Do, In Progress, Review/Eldorado, Review/UnB, and Done.',
      'The main epics are Foundation, Video Captioner, SDD Tool Selection, and SDD Intermediate (MLX-Sam PoC).',
      'Every Jira issue is written as a clear description followed by acceptance criteria as a bulleted list.'
    ],
    questions: [
      {
        id: 'q-jira-format',
        prompt: 'How is a Jira issue written?',
        options: [
          'A clear description followed by acceptance criteria as a bulleted list',
          'A single sentence with no criteria',
          'A list of commits only',
          'A link to Confluence only'
        ],
        answerIndex: 0
      },
      {
        id: 'q-jira-status',
        prompt: 'Which of these is a workflow status in the project?',
        options: ['Review/Eldorado', 'Blocked/External', 'QA/Sandbox', 'Ready/Ship'],
        answerIndex: 0
      }
    ]
  },
  {
    id: 'confluence',
    title: 'Documentation in Confluence',
    type: 'reference',
    body: [
      'The Confluence space key is CAU.',
      'Content is organized project-first, with per-PoC folders, plus shared Guides and Reference areas.',
      'An ML skills tree covers model scouting, implementation, and benchmarking.'
    ],
    questions: [
      {
        id: 'q-confluence-org',
        prompt: 'How is Confluence content organized?',
        options: [
          'Project-first, with per-PoC folders',
          'Alphabetically by author',
          'By date created only',
          'By file type'
        ],
        answerIndex: 0
      }
    ]
  },
  {
    id: 'conventions',
    title: 'Conventions',
    type: 'reference',
    body: [
      'Write in English only, regardless of the language of the request.',
      'Do not use emojis.',
      'Do not use em dashes.',
      'Do not include third-party citations or individual team member names in public-facing documents.',
      'Match the Diataxis type of the document you are editing.',
      'For Jira issues, write a clear description followed by acceptance criteria as a bulleted list.'
    ],
    questions: [
      {
        id: 'q-conv-language',
        prompt: 'What language do you write in, regardless of the request language?',
        options: ['English only', 'The language of the request', 'Portuguese only', 'Any language'],
        answerIndex: 0
      },
      {
        id: 'q-conv-public',
        prompt: 'What must you avoid in public-facing documents?',
        options: [
          'Third-party citations and individual team member names',
          'Headings and bullet lists',
          'Links to Confluence',
          'Acceptance criteria'
        ],
        answerIndex: 0
      }
    ]
  },
  {
    id: 'complete',
    title: 'Orientation complete',
    type: 'reference',
    body: [
      'You have completed the orientation.',
      'For day-to-day work, the Jira board for project CAU and the Confluence space CAU are your main references.',
      'Remember the filing rule: group by proof of concept first, then label by Diataxis type.'
    ],
    questions: []
  }
];
