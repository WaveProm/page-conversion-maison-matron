import { type ClassNameValue, twMerge } from "tailwind-merge";

export const cn = (...classes: ClassNameValue[]) => twMerge(classes);

export const capitalized = (text: string) =>
  text.charAt(0).toUpperCase() + text.slice(1);
