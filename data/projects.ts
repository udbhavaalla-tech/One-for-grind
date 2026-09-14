import { Project } from '@/types';

export const projects: Project[] = [
  {
    id: 'proj-1',
    title: 'Projectile Motion Simulator',
    difficulty: 'Beginner',
    estimatedTime: '2-4 days',
    skillsRequired: ['Python', 'Mathematics'],
    requirements: {
      software: ['Python 3.x', 'Matplotlib', 'NumPy'],
    },
    description: 'A tool to simulate the path of a projectile given initial velocity and angle.',
    problemStatement: 'How does air resistance and gravity affect the trajectory of a projectile in real-time?',
    learningOutcomes: [
      'Basic kinematics equations',
      'Data visualization with Matplotlib',
      'Implementing physics in code',
    ],
    steps: [
      { step: 1, title: 'Kinematics Math', description: 'Research the equations for x and y coordinates of a projectile.' },
      { step: 2, title: 'Basic Logic', description: 'Create a Python script that calculates positions based on time steps.' },
      { step: 3, title: 'Visualization', description: 'Use Matplotlib to plot the trajectory.' },
      { step: 4, title: 'Interactivity', description: 'Allow users to input velocity and angle via console.' },
    ],
    resources: [
      { title: 'Khan Academy: Projectile Motion', url: 'https://www.khanacademy.org' },
    ],
    expectedResult: 'A graph showing the parabolic path of a projectile with adjustable parameters.',
    furtherImprovements: ['Add wind resistance', 'Compare multiple trajectories', 'Create a GUI using Tkinter'],
    category: 'Science',
  },
  {
    id: 'proj-2',
    title: 'Smart Plant Monitoring System',
    difficulty: 'Intermediate',
    estimatedTime: '1-2 weeks',
    skillsRequired: ['C++', 'Arduino', 'Electronics'],
    requirements: {
      hardware: ['Arduino Uno', 'Soil Moisture Sensor', 'DHT11 Temperature/Humidity Sensor', 'I2C LCD Display', 'Jumper Wires'],
      software: ['Arduino IDE'],
    },
    description: 'An automated system that monitors soil moisture and temperature, alerting the user when the plant needs water.',
    problemStatement: 'Prevent plant death due to overwatering or underwatering by monitoring environmental data.',
    learningOutcomes: [
      'Working with Analog sensors',
      'I2C communication for displays',
      'Basic control logic in C++',
    ],
    steps: [
      { step: 1, title: 'Circuit Assembly', description: 'Connect sensors and LCD to the Arduino.' },
      { step: 2, title: 'Sensor Calibration', description: 'Write code to read raw sensor values and map them to percentages.' },
      { step: 3, title: 'LCD Integration', description: 'Display the moisture and temperature readings on the screen.' },
      { step: 4, title: 'Alert System', description: 'Add an LED or Buzzer that triggers when moisture falls below a threshold.' },
    ],
    resources: [
      { title: 'Arduino Official Documentation', url: 'https://www.arduino.cc/en/Guide' },
    ],
    expectedResult: 'A functional device that displays real-time soil and air data on an LCD.',
    furtherImprovements: ['Add a water pump for auto-watering', 'Send data to a mobile app via ESP8266', 'Log data to an SD card'],
    category: 'Electronics',
  },
  {
    id: 'proj-3',
    title: 'AI Study Assistant',
    difficulty: 'Intermediate',
    estimatedTime: '1 week',
    skillsRequired: ['JavaScript', 'React', 'OpenAI API'],
    requirements: {
      software: ['Node.js', 'React', 'Tailwind CSS'],
    },
    description: 'A web application that takes a text-based study guide and generates a summary and a quiz.',
    problemStatement: 'Students often struggle to condense large amounts of information into study-ready formats.',
    learningOutcomes: [
      'Integrating LLM APIs',
      'State management in React',
      'Prompt engineering for educational content',
    ],
    steps: [
      { step: 1, title: 'UI Setup', description: 'Build a clean interface with a text input area and a result display.' },
      { step: 2, title: 'API Integration', description: 'Connect the frontend to the OpenAI GPT-4 API.' },
      { step: 3, title: 'Prompting', description: 'Create specific prompts to generate summaries vs. multiple-choice questions.' },
      { step: 4, title: 'Quiz Logic', description: 'Implement a way for users to answer questions and get instant feedback.' },
    ],
    resources: [
      { title: 'OpenAI API Documentation', url: 'https://platform.openai.com/docs' },
    ],
    expectedResult: 'A functional web app that automates study guide creation.',
    furtherImprovements: ['PDF upload support', 'Save study sets to local storage', 'Collaborative study rooms'],
    category: 'AI',
  },
];
