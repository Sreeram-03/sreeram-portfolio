export type ThemeMode = 'dark' | 'light';

export type ColumnIcon = 'degree' | 'internship' | 'awards';

export type EndpointKey = 'profile' | 'skills' | 'experience';

export interface NavItem {
  id: string;
  label: string;
}

export interface HeroHighlight {
  value: string;
  label: string;
}

export interface StackCategoryRaw {
  title: string;
  svgPaths: string;
  items: string[];
}

export interface LogEntry {
  metric: string;
  type: string;
  scope: string;
  title: string;
  description: string;
}

export interface RoleLog {
  title: string;
  company: string;
  location: string;
  period: string;
  entries: LogEntry[];
}

export interface CredentialItem {
  title: string;
  detail: string;
  meta?: string;
}

export interface CredentialColumn {
  heading: string;
  icon: ColumnIcon;
  items: CredentialItem[];
}

export interface EndpointItem {
  key: EndpointKey;
  label: string;
  path: string;
  payload: Record<string, string | string[]>;
}

export interface CommandAction {
  id: string;
  label: string;
  category: 'Navigation' | 'Actions' | 'Social';
  shortcut?: string;
  run: () => void;
}

export interface PortfolioMeta {
  brandName: string;
  brandTld: string;
  fullName: string;
  displayName: string;
  role: string;
  company: string;
  location: string;
  email: string;
  linkedinUrl: string;
  githubUrl: string;
  resumeUrl: string;
  resumeFileName: string;
  geodisStartYear: number;
  geodisStartMonthIndex: number; // 0-indexed: 10 = November
  internMonths: number;
  roleLabels: string[];
  tagline: string;
}

export interface PortfolioData {
  meta: PortfolioMeta;
  navItems: NavItem[];
  heroHighlights: HeroHighlight[];
  stackCategories: StackCategoryRaw[];
  workRoles: RoleLog[];
  educationColumns: CredentialColumn[];
  apiEndpoints: EndpointItem[];
}
