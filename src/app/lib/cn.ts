type ClassValue = string | false | null | undefined;

/** Une clases condicionales (versión mínima de clsx). */
export function cn(...classes: ClassValue[]) {
  return classes.filter(Boolean).join(" ");
}
