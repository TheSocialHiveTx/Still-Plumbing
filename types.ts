
export interface Service {
  title: string;
  desc: string;
  icon: string;
}

export interface FAQ {
  q: string;
  a: string;
}

export interface ProjectInfo {
  summary: string;
  seo: {
    title: string;
    description: string;
    h1: string;
    keywords: string[];
    slug: string;
    schema: any;
  };
}
