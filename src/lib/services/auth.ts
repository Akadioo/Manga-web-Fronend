import type { User } from '$lib/types';
import { API_URL } from '$lib/config/config';

async function handleError(res: Response) {
	const error = await res.json().catch(() => null);

	if (error?.message) {
		throw new Error(Array.isArray(error.message) ? error.message[0] : error.message);
	}

	throw new Error('Error desconocido en la API');
}

export async function registerUser(payload: {
	name: string;
	surname: string;
	email: string;
	phone?: string;
	password: string;
}): Promise<User> {
	const res = await fetch(`${API_URL}/users`, {
		method: 'POST',
		headers: {
			'Content-Type': 'application/json',
			Accept: 'application/json'
		},
		body: JSON.stringify({
			name: payload.name,
			surname: payload.surname,
			email: payload.email,
			phone: payload.phone ?? '',
			passwordHash: payload.password
		})
	});

	if (!res.ok) await handleError(res);
	return res.json();
}

export async function loginUser(payload: {
	email: string;
	password: string;
}): Promise<{ user: User; token: string }> {
	const res = await fetch(`${API_URL}/users/login`, {
		method: 'POST',
		headers: {
			'Content-Type': 'application/json',
			Accept: 'application/json'
		},
		body: JSON.stringify(payload)
	});

	if (!res.ok) await handleError(res);

	const data = await res.json();

	const token = data?.token || data?.sessionToken || data?.user?.userAuthToken;
	if (!token) throw new Error('Token no recibido desde backend');

	localStorage.setItem('sessionToken', token);
	localStorage.setItem('user', JSON.stringify(data.user));

	return { user: data.user, token };
}

export async function getUserFromToken(token: string): Promise<User> {
	const res = await fetch(`${API_URL}/users/fields?fields=id,email,type,name,surname,phone`, {
		headers: { Authorization: `Bearer ${token}` }
	});

	if (!res.ok) await handleError(res);
	return res.json();
}

export async function updateUserProfile(
	id: string,
	payload: { email?: string; phone?: string },
	token: string
): Promise<User> {
	const res = await fetch(`${API_URL}/users/${id}`, {
		method: 'PATCH',
		headers: {
			'Content-Type': 'application/json',
			Authorization: `Bearer ${token}`
		},
		body: JSON.stringify(payload)
	});

	if (!res.ok) await handleError(res);
	return res.json();
}

export async function requestPasswordReset(email: string): Promise<string> {
	const res = await fetch(`${API_URL}/users/recovery`, {
		method: 'POST',
		headers: {
			'Content-Type': 'application/json',
			Accept: 'application/json'
		},
		body: JSON.stringify({ email })
	});

	const data = await res.json().catch(() => null);

	if (!res.ok) await handleError(res);

	return data?.message || 'Correo enviado correctamente';
}

export function logoutUser() {
	localStorage.removeItem('sessionToken');
	localStorage.removeItem('user');
}
