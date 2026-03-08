
import { API_URL, APP_TOKEN } from '$lib/config/config';

async function handleResponse(res: Response) {
	const raw = await res.text();
	let data: any = {};
	try {
		data = raw ? JSON.parse(raw) : {};
	} catch {
		data = { message: raw };
	}
	if (!res.ok) {
		throw new Error(data?.message ?? `Error HTTP ${res.status}`);
	}
	return data;
}


export async function getAllTomes(): Promise<any[]> {
	const res = await fetch(`${API_URL}/tomes`, {
		method: 'GET',
		headers: {
			Accept: 'application/json',
			Authorization: `Bearer ${APP_TOKEN}`
		}
	});
	return handleResponse(res);
}
