<script lang="ts">
	import Button from '$lib/components/ui/Button.svelte';
	import { requestPasswordReset } from '$lib/services/auth';
	import { toast } from 'svelte-sonner';

	let email = '';
	let sent = false;
	let errorMsg = '';
	let isLoading = false;

	async function submit() {
		isLoading = true;
		errorMsg = '';
		try {
			const msg = await requestPasswordReset(email);
			sent = true;
			toast.success(msg || 'Correo de recuperación enviado');
		} catch (e: any) {
			errorMsg = e?.message || 'No se pudo enviar el correo de recuperación';
			toast.error(errorMsg);
		} finally {
			isLoading = false;
		}
	}
</script>

<div class="flex min-h-screen items-center justify-center bg-gray-50">
	<div class="w-full max-w-md rounded-lg bg-white p-8 shadow">
		<h1 class="mb-4 text-center text-2xl font-bold text-gray-900">Recuperar contraseña</h1>

		{#if sent}
			<div class="mb-4 rounded border border-green-200 bg-green-50 p-3 text-sm text-green-700">
				Si el correo existe, te enviaremos instrucciones para recuperar tu contraseña.
			</div>
			<a href="/auth/login" class="block text-center text-sm text-red-600 hover:underline">
				Volver a iniciar sesión
			</a>
		{:else}
			{#if errorMsg}
				<div class="mb-3 rounded border border-red-200 bg-red-50 p-3 text-sm text-red-700">
					{errorMsg}
				</div>
			{/if}

			<form on:submit|preventDefault={submit} class="space-y-4">
				<div>
					<label for="email" class="mb-1 block text-sm font-medium text-gray-700">
						Correo asociado a tu cuenta
					</label>
					<input
						id="email"
						bind:value={email}
						type="email"
						autocomplete="email"
						required
						class="w-full rounded border px-3 py-2"
						placeholder="tu@email.com"
					/>
				</div>

				<Button
					type="submit"
					class="w-full rounded bg-red-600 py-2 text-white transition hover:bg-red-700"
					disabled={isLoading}
				>
					{isLoading ? 'Enviando...' : 'Enviar instrucciones'}
				</Button>
			</form>
		{/if}
	</div>
</div>
