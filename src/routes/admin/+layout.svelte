<script lang="ts">
	import { auth } from '$lib/stores/auth';
	import { get } from 'svelte/store';
	import { goto } from '$app/navigation';
	import { onMount } from 'svelte';
	import { page } from '$app/stores';
	import { Toaster } from 'svelte-sonner';

	let loading = true;
	let isAdmin = false;

	const links = [
		{ href: '/admin', label: 'Dashboard' },
		{ href: '/admin/editorials', label: 'Editoriales' },
		{ href: '/admin/mangas', label: 'Mangas' },
		{ href: '/admin/tomos', label: 'Tomos' },
		{ href: '/admin/users', label: 'Usuarios' },
		{ href: '/admin/stock', label: 'Stock' },
		{ href: '/admin/orders', label: 'Pedidos' },
		{ href: '/admin/manual', label: 'Manual' }
	];

	onMount(async () => {
		await auth.initFromStorage();
		const { user, sessionToken } = get(auth);

		if (!sessionToken || !user) {
			goto('/auth/login');
			return;
		}

		isAdmin = user.type === 'ADMIN';
		loading = false;
	});

	function handleGoHome() {
		goto('/');
	}
</script>

{#if loading}
	<div class="flex h-screen items-center justify-center bg-gray-50 text-gray-600">
		<p class="animate-pulse text-lg">Verificando permisos...</p>
	</div>
{:else if !isAdmin}
	<div class="flex min-h-screen items-center justify-center bg-gray-50">
		<div class="w-full max-w-md rounded-lg bg-white p-8 text-center shadow">
			<h1 class="mb-3 text-2xl font-bold text-gray-900">No autorizado</h1>
			<p class="mb-6 text-gray-600">Esta sección es solo para administradores.</p>
			<button
				on:click={handleGoHome}
				class="w-full rounded-lg bg-red-600 px-4 py-2 text-white transition hover:bg-red-700"
			>
				Volver al inicio
			</button>
		</div>
	</div>
{:else}
	<div class="flex min-h-[calc(100vh-64px)] bg-gray-100">
		<aside class="w-56 border-r bg-white">
			<div class="border-b px-4 py-3 text-sm font-semibold text-red-600">Admin Panel</div>
			<nav class="flex flex-col py-4 text-sm">
				{#each links as link}
					<button
						class="px-4 py-2 text-left transition hover:bg-gray-100
						{$page.url.pathname === link.href ? 'border-l-4 border-red-500 bg-gray-50 font-semibold' : ''}"
						on:click={() => goto(link.href)}
					>
						{link.label}
					</button>
				{/each}
			</nav>
		</aside>

		<main class="relative flex-1 p-6">
			<slot />
		</main>
	</div>

	<Toaster
		position="top-right"
		expand={true}
		richColors={true}
		duration={3000}
		closeButton={true}
		pauseWhenPageHidden={true}
	/>
{/if}
