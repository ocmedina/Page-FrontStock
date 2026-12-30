/** Direcciones que se repiten en toda la página. */
export const LOGIN_URL = process.env.NEXT_PUBLIC_LOGIN_URL || "https://site.frontstock.com.ar/login";
export const APP_URL = LOGIN_URL.replace(/\/login\/?$/, "");
export const REGISTER_URL = `${APP_URL}/register`;
export const WHATSAPP_URL = "https://wa.me/5492604407734";
