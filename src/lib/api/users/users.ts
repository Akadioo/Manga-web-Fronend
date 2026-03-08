const API_URL = import.meta.env.VITE_PUBLIC_API_URL;

export async function login(email: string, password: string) {
	const response = await fetch(`${API_URL}/users/login`, {
		method: 'POST',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify({ email, password })
	});

	if (!response.ok) {
		const text = await response.text();
		throw new Error(text || 'Error al iniciar sesión');
	}

	const data = await response.json();
	localStorage.setItem('authToken', data.token);
	localStorage.setItem('user', JSON.stringify(data.user));
	return data.user;
}

export async function register(userData: {
	name: string;
	surname: string;
	email: string;
	phone: string;
	password: string;
}) {
	const response = await fetch(`${API_URL}/users`, {
		method: 'POST',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify({
			...userData,
			passwordHash: userData.password
		})
	});

	if (!response.ok) {
		const text = await response.text();
		throw new Error(text || 'Error al registrar usuario');
	}

	return response.json();
}

export async function getUserByToken() {
	const token = localStorage.getItem('authToken');
	if (!token) throw new Error('No hay token de sesión');

	const response = await fetch(`${API_URL}/users/id-by-session/${token}`);
	if (!response.ok) throw new Error('Token inválido o expirado');
	return response.json();
}

export function logout() {
	localStorage.removeItem('authToken');
	localStorage.removeItem('user');
}
