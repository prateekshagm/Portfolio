import type {
  ProjectCategory,
  ProjectItem,
  SkillCategory,
  SkillItem,
} from '../data/portfolioData';

export interface ContactFormValues {
  name: string;
  email: string;
  message: string;
}

export interface ContactFormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export interface ContactValidationResult {
  isValid: boolean;
  errors: ContactFormErrors;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function filterSkills(skills: SkillItem[], category: SkillCategory): SkillItem[] {
  if (category === 'all') {
    return skills;
  }
  return skills.filter((skill) => skill.category === category);
}

export function filterProjects(
  projects: ProjectItem[],
  category: ProjectCategory
): ProjectItem[] {
  if (category === 'all') {
    return projects;
  }
  return projects.filter((project) => project.category === category);
}

export function validateContactForm(values: ContactFormValues): ContactValidationResult {
  const errors: ContactFormErrors = {};
  const name = values.name.trim();
  const email = values.email.trim();
  const message = values.message.trim();

  if (name.length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }

  if (!email) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (message.length < 10) {
    errors.message = 'Please enter a message (at least 10 characters).';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function buildMailtoUrl(recipientEmail: string, values: ContactFormValues): string {
  const cleanName = values.name.trim();
  const cleanEmail = values.email.trim();
  const cleanMessage = values.message.trim();
  const subject = cleanName
    ? `Portfolio Inquiry from ${cleanName}`
    : 'AI Engineer Internship Inquiry';
  const body = `${cleanMessage}\n\n— ${cleanName}${cleanEmail ? ` (${cleanEmail})` : ''}`;

  return `mailto:${recipientEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function getAdjacentProjectId(
  projects: ProjectItem[],
  currentId: string,
  direction: 'next' | 'prev'
): string | null {
  if (projects.length === 0) {
    return null;
  }
  const currentIndex = projects.findIndex((project) => project.id === currentId);
  if (currentIndex === -1) {
    return projects[0].id;
  }
  const offset = direction === 'next' ? 1 : -1;
  const targetIndex = (currentIndex + offset + projects.length) % projects.length;
  return projects[targetIndex].id;
}
