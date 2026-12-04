export interface Service {
  id: number;
  title: string;
  description: string;
  image: string;
  icon: string;
}


export interface WorkProject {
  id: number;
  title: string;
  category: string;
  video: string;
  poster: string;
  description: string;
}


export interface NavLink {
  label: string;
  path: string;
}

export interface JobPosition {
  id: number;
  title: string;
  description: string;
}