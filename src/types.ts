// src/types.ts
export interface ButtonProps {
  label: string;
  link: string;
}

export interface SectionProps {
  id: string;
  title: string;
  description: string;
  buttons?: ButtonProps[];
}