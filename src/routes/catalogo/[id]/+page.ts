import type { PageLoad } from './$types';

export const load: PageLoad = async ({ params, fetch }) => {
	const id = params.id;

	if (!id) {
		console.warn('No se encontró el ID de la serie.');
		return { tomes: [] };
	}

	const res = await fetch(`${import.meta.env.VITE_PUBLIC_API_URL}/tomes?book_series_id=${id}`);

	if (!res.ok) {
		console.error(`Error al obtener tomos (${res.status})`);
		return { tomes: [] };
	}

	const tomes = await res.json();
	return { tomes };
};
