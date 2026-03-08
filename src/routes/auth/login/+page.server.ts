export async function _login(email: string, password: string) {
	const response = await fetch('https://manganostore-consumer.onrender.com/users/login', {
		method: 'POST',
		headers: {
			'Content-Type': 'application/json'
		},
		body: JSON.stringify({ email, password })
	});

	if (!response.ok) {
		throw new Error('Error al iniciar sesión');
	}

	const data = await response.json();

	return data;
}
