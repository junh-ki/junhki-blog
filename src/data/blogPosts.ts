export type BlogSection = {
  heading: string;
  body: string;
};

export type BlogPost = {
  slug: string;
  title: string;
  publishedAt: string;
  readTime: string;
  excerpt: string;
  tags: string[];
  cardImageUrl?: string;
  cardImageAlt?: string;
  youtubeUrl?: string;
  content: {
    intro: string;
    sections: BlogSection[];
  };
};

export const blogPosts: BlogPost[] = ([
  {
    slug: 'toronto-ontario-canada',
    title: '[Travel] Toronto, Ontario / Canada',
    publishedAt: 'July 19, 2026',
    readTime: '3 min read',
    excerpt:
      'A short travel video from a trip to Toronto, Ontario, wandering the city between the CN Tower, the harbourfront, and the downtown core.',
    tags: ['Travel', 'Canada', 'Vlog'],
    youtubeUrl: 'https://www.youtube.com/watch?v=jhxCQ7XYwlU',
    content: {
      intro:
        'This is a hobby side of the blog: outside of engineering write-ups, I like documenting trips on video. This one is from Toronto, Ontario, one of the more walkable cities I have visited, with the lake, the skyline, and the neighbourhoods all within reach on foot or transit.',
      sections: [
        {
          heading: 'About the Trip',
          body: 'Toronto packs a lot into a compact downtown: the CN Tower, the harbourfront along Lake Ontario, and a dense grid of neighbourhoods each with a distinct character. The video below is a short cut of the walk, no narration, just the city.',
        },
      ],
    },
  },
] as BlogPost[]).sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());
