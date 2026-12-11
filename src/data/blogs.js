import { rustTuringCompleteBlog } from './blogs/rust-turing-complete.js'
import { goWhyUniqueBlog } from './blogs/go-why-unique.js'

export const blogs = [
  {
    slug: 'how-far-has-ai-been-adopted-in-indian-higher-education',
    title: 'How Far Has AI Been Adopted in Indian Higher Education?',
    content: [
      {
        type: 'paragraph',
        text: 'Artificial Intelligence (AI) is rapidly reshaping Indian higher education, [[moving from experimentation to mainstream adoption]]. AI tools are being used to make learning more personalized, improve teaching methods, and simplify how colleges are managed. These technologies help teachers handle big classes, give students customized support, and make administrative work easier. However, the growing use of AI also brings challenges, such as training staff, updating technology, and addressing ethical concerns.',
      },
      {
        type: 'paragraph',
        text: 'Across India, colleges and universities are quickly moving beyond initial experiments with AI to integrating these technologies into everyday academic life. AI-driven tools now support a variety of function, [[personalizing lessons]], helping teachers manage large classes, creating teaching materials, and enabling more efficient grading and feedback. Many institutions are also using chatbots to answer routine student questions and adaptive learning platforms to address individual student needs. This shift isn\'t limited to science or engineering departments; it is reaching across disciplines, changing the way students learn and how teachers plan and deliver lessons.',
      },
      {
        type: 'paragraph',
        text: 'To better understand how these rapid changes are perceived in the academic community, it helps to look at discussions happening online. For example, a recent question posted by a user on Reddit captures both the hope and hesitation experienced by many:',
      },
      {
        type: 'quote',
        text: 'I recently came across a report saying that [[over 50% of higher education institutions (HEIs) in India are now using generative AI]] to develop learning materials. On top of that, around 60% of these institutions are allowing students to use AI tools in their studies. How are universities and students adapting to this shift? Do you think this widespread use of AI in education is beneficial, or are there potential downsides we should be worried about?',
        cite: 'Reddit user shobbit_pratap',
      },
      {
        type: 'paragraph',
        text: 'The responses to the Reddit post showed that people have [[mixed feelings]] about the use of AI in Indian colleges. Some users were skeptical and worried that too much use of AI could make students and teachers take shortcuts, leading to less real learning and creativity. They felt that if teachers and students rely too much on AI, it could hurt the quality of education. But as technology becomes a daily part of college life, one important question remains:',
      },
      {
        type: 'paragraph',
        text: '[[Can the true value of education be preserved]] if machines play such a big role in teaching and learning, or does [[real understanding always require the human touch]]?',
        emphasis: true,
      },
      {
        type: 'paragraph',
        text: 'To move beyond general observations and online opinions, an empirical study was conducted by IshikaB86 involving 25 faculty members from diverse departments such as Computer Science, Electrical Engineering, Electronics & Communication, Mechanical Engineering, and Information Technology.',
      },
      {
        type: 'paragraph',
        text: 'This study draws on survey data from 25 faculty members spanning multiple departments, age groups, and levels of teaching experience in Indian higher education. Results show that while overall awareness of AI is moderate, most faculty members feel ready to implement AI in both teaching and administration, with many having received some form of training. Younger faculty and those in technology-focused departments exhibit greater comfort and enthusiasm for AI, while positive attitudes are most common among respondents with higher technical skills and more exposure to AI-related development.',
      },
      {
        type: 'paragraph',
        text: 'Overall, the findings suggest that Indian colleges and universities are in a [[transitional stage]], open to integrating AI but still facing gaps in awareness, training, and cross-disciplinary adoption. Continued support for professional development and improvements in digital infrastructure will be key to ensuring that AI\'s full benefits can be realized across all academic departments and educator generations, while maintaining educational quality and integrity.',
      },
      {
        type: 'paragraph',
        text: 'On average, the surveyed faculty are 46 years old with 16 years of teaching experience, and the group is evenly split between men and women. Their awareness of AI rates moderately at 2.9 out of 5, but implementation readiness is high at 4.0. Perceived benefits of AI and technical comfort also score well, at 3.5 and 3.6 respectively. This suggests the faculty are generally experienced and open to adopting AI in their academic practices.',
      },
      {
        type: 'paragraph',
        text: 'Answering the deeper question of whether technology alone can deliver real educational value, this research finds that AI\'s impact in Indian higher education is [[meaningful, yet incomplete without the human element]]. The faculty data shows that readiness and positive attitudes toward AI depend on experience, training, and a willingness to adapt, all rooted in personal and professional growth. While AI tools can make learning more personalized and efficient, true understanding and educational quality still rely on the expertise, mentorship, and judgment of educators. In other words, technology is a powerful aid, but the heart of learning continues to be shaped by human knowledge, creativity, and connection.',
      },
      {
        type: 'paragraph',
        text: 'Special thanks to Ishika and all survey participants and collaborators who contributed to this survey design and dataset preparation. This study was conducted and analyzed by Abdullah Khan, a student with a dedicated focus on technology\'s impact in education.',
      },
    ],
  },
  rustTuringCompleteBlog,
  goWhyUniqueBlog,
]

export function getBlogBySlug(slug) {
  return blogs.find((blog) => blog.slug === slug)
}
