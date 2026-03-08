
import { API_URL } from '$lib/config/config';
import { get } from 'svelte/store';
import { auth } from '$lib/stores/auth';

type AddressPayload = {
	id?: string;
	country: string;
	region: string;
	province: string;
	district: string;
	street: string;
	number: string;
	aditional_information?: string;
	userId: string;
};


async function authFetch(path: string, init: RequestInit = {}) {
	const { sessionToken } = get(auth);
	if (!sessionToken) throw new Error('No hay sesión activa');

	const headers: Record<string, string> = {
		Accept: 'application/json',
		'Content-Type': 'application/json',
		'x-user-session': sessionToken,
		...(init.headers as Record<string, string>)
	};

	const res = await fetch(`${API_URL}${path}`, {
		...init,
		headers
	});

	const text = await res.text();
	const data = text ? JSON.parse(text) : null;

	if (!res.ok) throw new Error(data?.message || 'Error en la petición');
	return data;
}


export async function createAddress(payload: AddressPayload) {
	const body = {
		id: crypto.randomUUID(),
		country: payload.country,
		region: payload.region,
		province: payload.province,
		district: payload.district,
		street: payload.street,
		number: payload.number,
		aditional_information: payload.aditional_information ?? '',
		userId: payload.userId
	};

	return authFetch('/addresses', {
		method: 'POST',
		body: JSON.stringify(body)
	});
}

export async function getUserAddresses(userId: string) {
	const data = await authFetch(`/addresses?userId=${userId}`, { method: 'GET' });

	
	if (Array.isArray(data)) {
		return data;
	}

	
	if (data?.data && Array.isArray(data.data)) {
		return data.data;
	}

	
	return [];
}
