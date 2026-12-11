import uelLogo from '../logos/uel.png'
import spuLogo from '../logos/images.jfif'

export const education = [
  {
    id: 'uel',
    school: 'UEL',
    logo: uelLogo,
    logoClassName: 'rounded-md bg-white overflow-hidden',
    logoImageClassName: 'h-full w-full scale-110 object-contain',
    location: 'London, UK',
    degree: 'Masters in Computer Science',
    level: 'Masters',
    start: '2026',
    end: '2027',
    current: true,
  },
  {
    id: 'spu',
    school: 'Sikkim Professional University',
    logo: spuLogo,
    logoClassName: 'rounded-full overflow-hidden bg-white',
    logoImageClassName: 'h-full w-full object-cover',
    location: 'Sikkim, India',
    degree: 'Bachelors of Computer Applications',
    level: 'Bachelors',
    start: '2023',
    end: '2026',
    current: false,
  },
]
