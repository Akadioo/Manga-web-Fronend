import { API_URL } from '$lib/config/config';

const headers = {
	'Content-Type': 'application/json',
	'X-App-Token': import.meta.env.VITE_APP_TOKEN
};


export async function updateStockSet(tomeId: string, quantity: number) {
	const res = await fetch(`${API_URL}/inventory/tome/${tomeId}`, {
		method: 'PATCH',
		headers,
		body: JSON.stringify({ quantityOnHand: quantity })
	});

	if (!res.ok) throw new Error('Error actualizando stock');
	return res.json();
}


export async function increaseStock(tomeId: string, qty: number) {
	const res = await fetch(`${API_URL}/inventory/tome/${tomeId}/increase/${qty}`, {
		method: 'PATCH',
		headers
	});

	if (!res.ok) throw new Error('Error aumentando stock');
	return res.json();
}


export async function decreaseStock(tomeId: string, qty: number) {
	const res = await fetch(`${API_URL}/inventory/tome/${tomeId}/decrease/${qty}`, {
		method: 'PATCH',
		headers
	});

	if (!res.ok) throw new Error('Error disminuyendo stock');
	return res.json();
}
