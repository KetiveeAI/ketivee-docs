// Define types for our data structures
export interface Comment {
  id: number;
  text: string;
  author: string;
  timestamp: string;
}

export interface Post {
  id: number;
  title: string;
  content: string;
  author: string;
  timestamp: string;
  comments: Comment[];
}

// In-memory database simulation
export let posts: Post[] = [
  {
    id: 1,
    title: 'First time setting up Docker, any tips?',
    content: 'I\'m following the guide in the docs, but I was wondering if anyone had advice for optimizing Docker on Windows for a Next.js project.',
    author: 'NewDev22',
    timestamp: '3 hours ago',
    comments: [
      {
        id: 101,
        text: 'Make sure you have WSL2 enabled, it makes a huge difference for performance!',
        author: 'DockerPro',
        timestamp: '2 hours ago',
      },
    ],
  },
  {
    id: 2,
    title: 'PSA: Remember to configure your Git SSH keys!',
    content: 'Just a friendly reminder to everyone to set up SSH keys for GitHub. It saves a lot of time and is much more secure than using HTTPS with passwords.',
    author: 'Admin',
    timestamp: '1 day ago',
    comments: [],
  },
];
