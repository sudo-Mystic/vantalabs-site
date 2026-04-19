export type NavLink = {
  label: string;
  href: string;
};

export type ServiceItem = {
  title: string;
  description: string;
  outcomes: string[];
};

export type WorkItem = {
  title: string;
  category: string;
  summary: string;
  impact: string;
};

export type ProcessStep = {
  step: string;
  title: string;
  description: string;
};
