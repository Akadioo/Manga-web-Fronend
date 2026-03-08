import { API_URL } from '$lib/config/config';
import { get } from 'svelte/store';
import { auth } from '$lib/stores/auth';

function getAuthHeader() {
	const token = get(auth)?.sessionToken;
	if (!token) throw new Error('No hay token de sesión');
	return { Authorization: `Bearer ${token}` };
}

export async function getAllOrders() {
	try {
		const res = await fetch(`${API_URL}/orders`, {
			method: 'GET',
			headers: {
				Accept: 'application/json',
				...getAuthHeader()
			}
		});

		if (!res.ok) {
			const raw = await res.text();
			throw new Error(`Error HTTP ${res.status}: ${raw}`);
		}

		const data = await res.json();
		return data.data ?? [];
	} catch (err) {
		console.error(' Error cargando órdenes:', err);
		throw err;
	}
}

export async function getOrderById(id: string) {
	try {
		const res = await fetch(`${API_URL}/orders/${id}`, {
			headers: {
				Accept: 'application/json',
				...getAuthHeader()
			}
		});

		if (!res.ok) {
			const raw = await res.text();
			throw new Error(`Error HTTP ${res.status}: ${raw}`);
		}

		return await res.json();
	} catch (err) {
		console.error(' Error obteniendo orden:', err);
		throw err;
	}
}


export async function createOrder(payload: any) {
	try {
		const res = await fetch(`${API_URL}/orders`, {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json',
				...getAuthHeader()
			},
			body: JSON.stringify(payload)
		});

		if (!res.ok) {
			const error = await res.text();
			throw new Error(`Error creando orden: ${res.status} - ${error}`);
		}

		return await res.json();
	} catch (err) {
		console.error('Error en createOrder:', err);
		throw err;
	}
}
