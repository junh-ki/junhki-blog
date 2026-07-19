export type BlogSection = {
  heading: string;
  body: string;
};

export type BlogPost = {
  slug: string;
  title: string;
  publishedAt: string;
  filmedAt?: string;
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
    filmedAt: 'February - March 2016',
    readTime: '3 min read',
    excerpt:
      'A farewell video made just before moving on from Toronto, Ontario, where I lived and worked from mid-2015 into 2016, one of Canada\'s most multicultural cities.',
    tags: ['Travel', 'Canada', 'Vlog'],
    cardImageAlt: 'A glimpse of the City of Toronto',
    youtubeUrl: 'https://www.youtube.com/watch?v=jhxCQ7XYwlU',
    content: {
      intro:
        'This is a hobby side of the blog: outside of engineering write-ups, I put this one together near the end of a stretch living and working in Toronto. I moved there in July 2015, and by early 2016 I knew I would be leaving soon, so before I left I made this video as a send-off to the city.',
      sections: [
        {
          heading: 'About the City',
          body: 'Toronto is one of the most multicultural cities in Canada, and living there for that year left a real impression: the CN Tower, the harbourfront along Lake Ontario, and a mix of neighbourhoods that make up the downtown core. This is a glimpse of the city I actually lived in, not just a tourist pass-through.',
        },
        {
          heading: 'Behind the Video',
          body: 'Filmed on a Sony A5000 (ILCE5000LW) mirrorless camera with the 16-50mm kit lens. Soundtrack: Beck\'s "Ramona" (acoustic version and the studio version), plus a suite from The Devil Wears Prada score by Theodore Shapiro.',
        },
      ],
    },
  },
] as BlogPost[]).sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());
