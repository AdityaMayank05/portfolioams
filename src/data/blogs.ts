export interface Blog {
  id: string
  title: string
  excerpt: string
  content: string
  publishDate: string
  hashtags: string[]
  readTime: string
  image?: string
}

export const blogs: Blog[] = [
  {
    id: 'getting-started-with-nextjs',
    title: 'Getting Started with Next.js 14',
    excerpt:
      'Learn the fundamentals of Next.js 14 and build your first full-stack application with the latest features including App Router, Server Components, and more.',
    content: 'This is the full content of the blog post...',
    publishDate: '2024-01-15',
    hashtags: ['Next.js', 'React', 'Web Development', 'JavaScript'],
    readTime: '5 min read',
    image: '/next.svg',
  },
  {
    id: 'mastering-typescript',
    title: 'Mastering TypeScript for Modern Development',
    excerpt:
      'Dive deep into TypeScript features, best practices, and how to leverage type safety in your projects for better code quality and developer experience.',
    content: 'This is the full content of the blog post...',
    publishDate: '2024-01-10',
    hashtags: ['TypeScript', 'JavaScript', 'Programming', 'Best Practices'],
    readTime: '8 min read',
    image: '/file.svg',
  },
  {
    id: 'ai-in-web-development',
    title: 'AI Integration in Modern Web Applications',
    excerpt:
      'Explore how artificial intelligence is transforming web development and learn practical ways to integrate AI features into your applications.',
    content: 'This is the full content of the blog post...',
    publishDate: '2024-01-05',
    hashtags: ['AI', 'Machine Learning', 'Web Development', 'Innovation'],
    readTime: '12 min read',
    image: '/star.jpg',
  },
  {
    id: 'responsive-design-principles',
    title: 'Responsive Design Principles for 2024',
    excerpt:
      'Master the art of creating beautiful, responsive websites that work seamlessly across all devices and screen sizes.',
    content: 'This is the full content of the blog post...',
    publishDate: '2023-12-28',
    hashtags: ['CSS', 'Responsive Design', 'UI/UX', 'Web Design'],
    readTime: '6 min read',
    image: '/window.svg',
  },
  {
    id: 'performance-optimization',
    title: 'Performance Optimization Techniques',
    excerpt:
      'Learn advanced techniques to optimize your web applications for speed, efficiency, and better user experience.',
    content: 'This is the full content of the blog post...',
    publishDate: '2023-12-20',
    hashtags: ['Performance', 'Optimization', 'Web Development', 'Best Practices'],
    readTime: '10 min read',
    image: '/globe.svg',
  },
  {
    id: 'state-management-react',
    title: 'State Management in React Applications',
    excerpt:
      'Comprehensive guide to managing state in React applications using modern patterns and libraries.',
    content: 'This is the full content of the blog post...',
    publishDate: '2023-12-15',
    hashtags: ['React', 'State Management', 'Redux', 'Zustand'],
    readTime: '7 min read',
    image: '/vercel.svg',
  },
]

export function getBlogById(id: string): Blog | undefined {
  return blogs.find((b) => b.id === id)
}

export function getAllBlogIds(): string[] {
  return blogs.map((b) => b.id)
}


