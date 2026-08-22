import jsLogo from '../assets/Logos/js.png'
import tsLogo from '../assets/Logos/ts.png'
import pythonLogo from '../assets/Logos/py.png'
import goLogo from '../assets/Logos/go.svg'
import reactLogo from '../assets/Logos/react.png'
import nextLogo from '../assets/Logos/next.png'
import nodeLogo from '../assets/Logos/node.png'
import postgresqlLogo from '../assets/Logos/postgresql.svg'
import mongoLogo from '../assets/Logos/mongo.png'
import redisLogo from '../assets/Logos/redis.svg'
import nginxLogo from '../assets/Logos/nginx.svg'
import awsLogo from '../assets/Logos/aws.png'
import firebaseLogo from '../assets/Logos/firebase.png'
import claudeLogo from '../assets/Logos/claude.svg'
import cursorLogo from '../assets/Logos/cursor.svg'
import geminiLogo from '../assets/Logos/gemini.svg'
import chatgptLogo from '../assets/Logos/openai.svg'
import gitLogo from '../assets/Logos/git.png'
import githubLogo from '../assets/Logos/github.png'
import dockerLogo from '../assets/Logos/docker.svg'
import vercelLogo from '../assets/Logos/vercel.svg'

export const skillGroups = [
  {
    label: 'Languages',
    items: [
      { name: 'JavaScript', src: jsLogo },
      { name: 'TypeScript', src: tsLogo },
      { name: 'Python', src: pythonLogo },
      { name: 'Go', src: goLogo },
    ],
  },
  {
    label: 'Frontend',
    items: [
      { name: 'React', src: reactLogo },
      { name: 'Next.js', src: nextLogo },
    ],
  },
  {
    label: 'Backend & Database',
    items: [
      { name: 'Node.js', src: nodeLogo },
      { name: 'PostgreSQL', src: postgresqlLogo },
      { name: 'MongoDB', src: mongoLogo },
      { name: 'Redis', src: redisLogo },
      { name: 'nginx', src: nginxLogo },
      { name: 'AWS', src: awsLogo },
      { name: 'Firebase', src: firebaseLogo },
    ],
  },
  {
    label: 'Workflow & AI',
    items: [
      { name: 'Claude', src: claudeLogo },
      { name: 'Cursor', src: cursorLogo },
      { name: 'Gemini', src: geminiLogo },
      { name: 'ChatGPT', src: chatgptLogo },
      { name: 'Git', src: gitLogo },
      { name: 'GitHub', src: githubLogo },
      { name: 'Docker', src: dockerLogo },
      { name: 'Vercel', src: vercelLogo },
    ],
  },
]

export const allSkillItems = skillGroups.flatMap((group) => group.items)
