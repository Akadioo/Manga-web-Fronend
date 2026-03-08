import { API_URL } from '$lib/config/config';
import { get } from 'svelte/store';
import { auth } from '$lib/stores/auth';

async function adminFetch(path: string, init: RequestInit = {}) {
	const { sessionToken } = get(auth);
	if (!sessionToken) throw new Error('No hay token de sesión');

	const isFormData = init.body instanceof FormData;

	const headers: Record<string, string> = {
		Accept: 'application/json',
		'x-user-session': sessionToken,
		...(!isFormData && init.body ? { 'Content-Type': 'application/json' } : {}),
		...(init.headers as Record<string, string>)
	};

	const res = await fetch(`${API_URL}${path}`, {
		...init,
		headers
	});

	const text = await res.text();
	let data: any = null;

	try {
		data = text ? JSON.parse(text) : null;
	} catch {
		data = { message: text || null };
	}

	const extractMessage = (msg: any): string => {
		if (!msg) return 'Error desconocido';
		if (Array.isArray(msg)) return msg[0];
		if (typeof msg === 'string') return msg;
		return 'Error desconocido';
	};

	if (!res.ok) {
		throw new Error(extractMessage(data?.message));
	}

	if (!text || text.trim() === '' || res.status === 204) {
		return { message: 'OK' };
	}

	return data;
}


export async function getDashboardStats() {
	const [mangas, users, tomes] = await Promise.all([
		adminFetch('/mangas?limit=0'),
		adminFetch('/users?limit=0'),
		adminFetch('/tomes?limit=0').catch(() => [])
	]);

	const totalStock = Array.isArray(tomes)
		? tomes.reduce((acc: number, t: any) => acc + Number(t.stock || 0), 0)
		: 0;

	const lowStock = Array.isArray(tomes) ? tomes.filter((t: any) => Number(t.stock || 0) <= 3) : [];

	return {
		totalMangas: Array.isArray(mangas) ? mangas.length : mangas?.data?.length || 0,
		totalUsers: Array.isArray(users) ? users.length : users?.data?.length || 0,
		totalStock,
		lowStock
	};
}

export async function getAdminMangas() {
	const data = await adminFetch('/mangas?limit=0');
	return Array.isArray(data) ? data : (data.data ?? []);
}

export async function createAdminManga(payload: {
	name: string;
	author: string;
	genre: string;
	editorialId: string;
	issn?: string;
	image: File;
}) {
	const fd = new FormData();
	fd.append('name', payload.name);
	fd.append('author', payload.author);
	fd.append('genre', payload.genre);
	fd.append('editorialId', payload.editorialId);
	if (payload.issn) fd.append('issn', payload.issn);
	fd.append('image', payload.image);

	return adminFetch('/mangas', {
		method: 'POST',
		body: fd
	});
}

export async function updateAdminManga(id: string, payload: any) {
	const cleanPayload = Object.fromEntries(
		Object.entries(payload).filter(([_, v]) => v !== undefined && v !== null && v !== '')
	);

	return adminFetch(`/mangas/${id}`, {
		method: 'PATCH',
		body: JSON.stringify(cleanPayload)
	});
}

export async function deleteAdminManga(id: string) {
	return adminFetch(`/mangas/${id}`, {
		method: 'DELETE',
		headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
		body: JSON.stringify({})
	});
}


export async function getAdminUsers() {
	const data = await adminFetch('/users?limit=0');
	return Array.isArray(data) ? data : (data.data ?? []);
}

export async function createAdminUser(payload: {
	name: string;
	surname: string;
	email: string;
	phone: string;
	password: string;
	type?: string;
}) {
	return adminFetch('/users', {
		method: 'POST',
		body: JSON.stringify({
			name: payload.name,
			surname: payload.surname,
			email: payload.email,
			phone: payload.phone,
			passwordHash: payload.password,
			type: payload.type ?? 'USER'
		})
	});
}

export async function updateAdminUser(
	id: string,
	payload: { name?: string; surname?: string; phone?: string; type?: string }
) {
	const cleanPayload = Object.fromEntries(
		Object.entries(payload).filter(([_, v]) => v !== undefined && v !== null && v !== '')
	);

	return adminFetch(`/users/${id}`, {
		method: 'PATCH',
		body: JSON.stringify(cleanPayload)
	});
}

export async function deleteAdminUser(id: string) {
	return adminFetch(`/users/${id}`, {
		method: 'DELETE',
		headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
		body: JSON.stringify({})
	});
}


export async function getAdminStock() {
	const tomes = await adminFetch('/tomes?limit=0').catch(() => []);
	return Array.isArray(tomes) ? tomes : (tomes.data ?? []);
}


export async function getAdminEditorials() {
	try {
		const data = await adminFetch('/editorials?limit=0');
		return Array.isArray(data) ? data : (data.data ?? []);
	} catch {
		const mangas = await getAdminMangas();
		const map = new Map<string, { id: string; name: string }>();
		for (const m of mangas) {
			const ed = m.editorial;
			if (ed?.id && ed?.name) map.set(ed.id, { id: ed.id, name: ed.name });
		}
		return Array.from(map.values());
	}
}

export async function createAdminEditorial(payload: any) {
	return adminFetch('/editorials', { method: 'POST', body: JSON.stringify(payload) });
}

export async function updateAdminEditorial(id: string, payload: any) {
	const cleanPayload = Object.fromEntries(
		Object.entries(payload).filter(([_, v]) => v !== undefined && v !== null && v !== '')
	);

	return adminFetch(`/editorials/${id}`, {
		method: 'PATCH',
		body: JSON.stringify(cleanPayload)
	});
}

export async function deleteAdminEditorial(id: string) {
	return adminFetch(`/editorials/${id}`, {
		method: 'DELETE',
		headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
		body: JSON.stringify({})
	});
}

export async function getAdminTomes() {
	const data = await adminFetch('/tomes?limit=0');
	return Array.isArray(data) ? data : (data.data ?? []);
}

export async function createAdminTome(payload: any) {
	return adminFetch('/tomes', { method: 'POST', body: payload });
}

export async function updateAdminTome(id: string, payload: any) {
	const fd = new FormData();

	
	for (const [key, value] of Object.entries(payload)) {
		if (value !== undefined && value !== null && value !== '') {
			fd.append(key, String(value));
		}
	}

	return adminFetch(`/tomes/${id}`, {
		method: 'PATCH',
		body: fd
	});
}

export async function deleteAdminTome(id: string) {
	return adminFetch(`/tomes/${id}`, {
		method: 'DELETE',
		headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
		body: JSON.stringify({})
	});
}

export async function getAdminTomesBySerie(
	bookSeriesId: string,
	options: { limit?: number; offset?: number } = {}
) {
	const params = new URLSearchParams({ book_series_id: bookSeriesId });
	if (options.limit !== undefined) params.append('limit', String(options.limit));
	if (options.offset !== undefined) params.append('offset', String(options.offset));

	const data = await adminFetch(`/tomes?${params.toString()}`);
	if (Array.isArray(data)) {
		return { data, total: data.length };
	}

	return {
		data: data.data ?? [],
		total: data.total ?? data.data?.length ?? 0
	};
}
