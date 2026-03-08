export const API_URL = import.meta.env.VITE_PUBLIC_API_URL as string;
export const APP_TOKEN = import.meta.env.VITE_PUBLIC_APP_TOKEN as string;

if (!API_URL) {
	throw new Error('API_URL no está configurada en tu entorno (.env)');
}

if (!APP_TOKEN) {
	throw new Error('APP_TOKEN no está configurada en tu entorno (.env)');
}
