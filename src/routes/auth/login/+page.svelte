<script lang="ts">
	import { goto } from '$app/navigation';
	import { setAuthUser } from '$lib/stores/auth';
	import { API_URL } from '$lib/config/config';

	let email = '';
	let password = '';
	let error = '';
	let loading = false;

	const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

	function validateLogin() {
		error = '';
		const trimmedEmail = email.trim();
		const trimmedPassword = password.trim();

		if (!trimmedEmail || !trimmedPassword) {
			error = 'Ingresa tu correo y contraseña';
			return false;
		}
		if (!emailRegex.test(trimmedEmail)) {
			error = 'Ingresa un correo válido';
			return false;
		}
		if (trimmedPassword.length < 4) {
			error = 'La contraseña es demasiado corta';
			return false;
		}

		return true;
	}

	async function handleLogin() {
		if (!validateLogin()) return;

		error = '';
		loading = true;

		try {
			const res = await fetch(`${API_URL}/users/login`, {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ email: email.trim(), password })
			});

			const data = await res.json();
			if (!res.ok) throw new Error(data.message || 'Error al iniciar sesión');

			const token = data.token || data.user?.userAuthToken;
			setAuthUser(data.user, token);

			await new Promise((resolve) => setTimeout(resolve, 800));
			goto('/');
		} catch (e: any) {
			error = e.message || 'Error al iniciar sesión';
		} finally {
			loading = false;
		}
	}
</script>

<div class="flex min-h-screen items-center justify-center bg-gray-50">
	<div class="w-full max-w-sm rounded-lg bg-white p-8 shadow">
		<h1 class="mb-4 text-center text-2xl font-bold text-gray-900">Iniciar sesión</h1>

		<form on:submit|preventDefault={handleLogin} class="space-y-4">
			<input
				type="email"
				bind:value={email}
				placeholder="Correo"
				required
				class="w-full rounded border px-3 py-2"
			/>
			<input
				type="password"
				bind:value={password}
				placeholder="Contraseña"
				required
				class="w-full rounded border px-3 py-2"
			/>

			{#if error}
				<p class="text-sm text-red-600">{error}</p>
			{/if}

			<button
				type="submit"
				class="w-full rounded bg-red-600 py-2 font-semibold text-white hover:bg-red-700 disabled:opacity-60"
				disabled={loading}
			>
				{loading ? 'Ingresando...' : 'Ingresar'}
			</button>
		</form>

		<div class="mt-4 text-center">
			<a href="/auth/forgot_password" class="text-sm text-red-600 hover:underline">
				¿Olvidaste tu contraseña?
			</a>
		</div>
	</div>
</div>
