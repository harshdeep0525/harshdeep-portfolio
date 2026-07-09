export type Project = {
  title: string;
  industry: string;
  image: string;
  problem: string;
  strategy: string;
  execution: string;
  results: string;
  metrics: {
    [key: string]: string;
  };
  tools: string[];
};