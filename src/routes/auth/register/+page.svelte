<script lang="ts">
	import { goto } from '$app/navigation';
	import Button from '$lib/components/ui/Button.svelte';
	import { registerUser, loginUser } from '$lib/services/auth';
	import { auth } from '$lib/stores/auth';

	let name = '';
	let surname = '';
	let email = '';
	let phone = '';
	let password = '';
	let confirmPassword = '';
	let errorMsg = '';
	let isLoading = false;

	let fieldErrors = {
		name: '',
		surname: '',
		email: '',
		phone: '',
		password: '',
		confirmPassword: ''
	};

	const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

	const phoneRegex = /^[0-9+\-\s]{7,20}$/;

	const nameRegex = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/;

	function validateForm() {
		fieldErrors = {
			name: '',
			surname: '',
			email: '',
			phone: '',
			password: '',
			confirmPassword: ''
		};

		let valid = true;

		const trimmedName = name.trim();
		if (!trimmedName) {
			fieldErrors.name = 'Ingresa tu nombre';
			valid = false;
		} else if (!nameRegex.test(trimmedName)) {
			fieldErrors.name = 'El nombre solo puede contener letras y espacios';
			valid = false;
		}

		const trimmedSurname = surname.trim();
		if (!trimmedSurname) {
			fieldErrors.surname = 'Ingresa tus apellidos';
			valid = false;
		} else if (!nameRegex.test(trimmedSurname)) {
			fieldErrors.surname = 'Los apellidos solo pueden contener letras y espacios';
			valid = false;
		}

		const trimmedEmail = email.trim();
		if (!trimmedEmail) {
			fieldErrors.email = 'Ingresa tu correo electrónico';
			valid = false;
		} else if (!emailRegex.test(trimmedEmail)) {
			fieldErrors.email = 'Ingresa un correo electrónico válido';
			valid = false;
		}

		const trimmedPhone = phone.trim();
		if (trimmedPhone && !phoneRegex.test(trimmedPhone)) {
			fieldErrors.phone = 'Ingresa un teléfono válido (solo números, espacios y + - )';
			valid = false;
		}

		if (!password) {
			fieldErrors.password = 'Ingresa una contraseña';
			valid = false;
		} else {
			if (password.length < 6) {
				fieldErrors.password = 'La contraseña debe tener al menos 6 caracteres';
				valid = false;
			}

			const hasLetter = /[a-zA-Z]/.test(password);
			const hasNumber = /[0-9]/.test(password);
			if (!hasLetter || !hasNumber) {
				fieldErrors.password = 'La contraseña debe incluir letras y números';
				valid = false;
			}
		}

		if (!confirmPassword) {
			fieldErrors.confirmPassword = 'Confirma tu contraseña';
			valid = false;
		} else if (password !== confirmPassword) {
			fieldErrors.confirmPassword = 'Las contraseñas no coinciden';
			valid = false;
		}

		return valid;
	}

	async function handleRegister() {
		errorMsg = '';

		if (!validateForm()) {
			errorMsg = 'Revisa los campos marcados en rojo';
			return;
		}

		isLoading = true;

		try {
			await registerUser({
				name: name.trim(),
				surname: surname.trim(),
				email: email.trim(),
				phone: phone.trim(),
				password
			});

			const { user, token } = await loginUser({
				email: email.trim(),
				password
			});

			await auth.setAuthUser(user, token);

			goto('/');
		} catch (e: any) {
			errorMsg =
				e.message && (e.message.includes('exists') || e.message.includes('duplicate'))
					? 'El correo ya está registrado.'
					: e.message || 'Error al crear la cuenta';
		} finally {
			isLoading = false;
		}
	}
</script>

<div class="flex min-h-screen items-center justify-center bg-gray-50">
	<div class="w-full max-w-md rounded-lg bg-white p-8 shadow">
		<h2 class="mb-4 text-center text-2xl font-bold text-gray-900">Crear Cuenta</h2>

		{#if errorMsg}
			<div class="mb-3 rounded border border-red-200 bg-red-50 p-3 text-sm text-red-700">
				{errorMsg}
			</div>
		{/if}

		<form on:submit|preventDefault={handleRegister} class="space-y-4">
			<div>
				<input
					bind:value={name}
					type="text"
					placeholder="Nombre"
					class="w-full rounded border px-3 py-2"
				/>
				{#if fieldErrors.name}<p class="mt-1 text-xs text-red-500">{fieldErrors.name}</p>{/if}
			</div>

			<div>
				<input
					bind:value={surname}
					type="text"
					placeholder="Apellidos"
					class="w-full rounded border px-3 py-2"
				/>
				{#if fieldErrors.surname}<p class="mt-1 text-xs text-red-500">{fieldErrors.surname}</p>{/if}
			</div>

			<div>
				<input
					bind:value={email}
					type="email"
					placeholder="Correo electrónico"
					class="w-full rounded border px-3 py-2"
				/>
				{#if fieldErrors.email}<p class="mt-1 text-xs text-red-500">{fieldErrors.email}</p>{/if}
			</div>

			<div>
				<input
					bind:value={phone}
					type="tel"
					placeholder="Teléfono"
					class="w-full rounded border px-3 py-2"
				/>
				{#if fieldErrors.phone}<p class="mt-1 text-xs text-red-500">{fieldErrors.phone}</p>{/if}
			</div>

			<div>
				<input
					bind:value={password}
					type="password"
					placeholder="Contraseña"
					class="w-full rounded border px-3 py-2"
				/>
				{#if fieldErrors.password}<p class="mt-1 text-xs text-red-500">
						{fieldErrors.password}
					</p>{/if}
			</div>

			<div>
				<input
					bind:value={confirmPassword}
					type="password"
					placeholder="Confirmar contraseña"
					class="w-full rounded border px-3 py-2"
				/>
				{#if fieldErrors.confirmPassword}<p class="mt-1 text-xs text-red-500">
						{fieldErrors.confirmPassword}
					</p>{/if}
			</div>

			<Button
				type="submit"
				class="w-full rounded bg-red-600 py-2 text-white transition hover:bg-red-700 disabled:opacity-60"
				disabled={isLoading}
			>
				{isLoading ? 'Creando...' : 'Registrarme'}
			</Button>

			<p class="mt-2 text-center text-sm">
				¿Ya tienes cuenta?
				<a href="/auth/login" class="font-medium text-red-600 hover:underline">Inicia sesión aquí</a
				>
			</p>
		</form>
	</div>
</div>
