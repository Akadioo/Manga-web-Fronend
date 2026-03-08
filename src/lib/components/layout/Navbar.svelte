<script lang="ts">
	import { goto } from '$app/navigation';
	import Button from '$lib/components/ui/Button.svelte';
	import { cartCount } from '$lib/stores/cart';
	import { auth } from '$lib/stores/auth';
	import { APP_CONFIG } from '$lib/constants';
	import { onDestroy, onMount } from 'svelte';
	import type { User } from '$lib/types';

	let authState: { user: User | null; sessionToken: string | null } = {
		user: null,
		sessionToken: null
	};
	let loading = true;

	const unsubscribe = auth.subscribe((value) => (authState = value));
	onDestroy(unsubscribe);

	onMount(async () => {
		await auth.initFromStorage();
		loading = false;
	});

	async function handleLogout() {
		await auth.clearSession();
		goto('/auth/login');
	}

	const navigation = [
		{ name: 'Inicio', href: '/' },
		{ name: 'Catálogo', href: '/catalogo' },
		{ name: 'Contacto', href: '/contacto' }
	];
</script>

<nav class="sticky top-0 z-50 border-b border-gray-800 bg-[#0D1117]/90 shadow-lg backdrop-blur-md">
	<div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
		<div class="flex h-16 items-center justify-between">
			<!-- LOGO -->
			<a href="/" class="flex items-center space-x-2">
				<span
					class="text-2xl font-extrabold tracking-tight text-white transition-colors hover:text-red-500"
				>
					{APP_CONFIG.name}
				</span>
			</a>

			<!-- LINKS -->
			<div class="flex items-center space-x-8">
				{#each navigation as item}
					<a
						href={item.href}
						class="text-sm font-medium text-gray-300 transition-colors hover:text-red-400"
					>
						{item.name}
					</a>
				{/each}

				{#if !loading && authState?.user?.type === 'ADMIN'}
					<a
						href="/admin"
						class="rounded-lg border border-red-600 px-3 py-1 text-sm font-semibold text-red-400 transition-colors hover:bg-red-600 hover:text-white"
					>
						Panel Admin
					</a>
				{:else if !loading && authState?.user?.type === 'USER'}
					<a
						href="/perfil"
						class="rounded-lg border border-gray-500 px-3 py-1 text-sm font-semibold text-gray-300 transition-colors hover:bg-gray-700"
					>
						Mi perfil
					</a>
				{/if}
			</div>

			<!-- USUARIO + CARRITO -->
			<div class="flex items-center space-x-4">
				{#if authState?.user}
					<div class="flex items-center space-x-2 text-sm text-gray-300">
						<span class="max-w-[160px] truncate font-semibold text-white">
							{authState.user.name}
							{authState.user.surname}
						</span>
						<Button variant="ghost" size="sm" class="hover:text-red-600" on:click={handleLogout}>
							Cerrar sesión
						</Button>
					</div>
				{:else if !loading}
					<div class="flex items-center gap-2">
						<a href="/auth/login">
							<Button variant="ghost" size="sm" class="text-gray-300 hover:text-red-500"
								>Iniciar Sesión</Button
							>
						</a>
						<a href="/auth/register">
							<Button variant="ghost" size="sm" class="text-gray-300 hover:text-red-500"
								>Registrarse</Button
							>
						</a>
					</div>
				{/if}

				<!-- CARRITO -->
				<a href="/carrito" class="group relative" aria-label="Carrito">
					<svg
						class="h-6 w-6 text-gray-300 transition-colors group-hover:text-red-500"
						fill="none"
						viewBox="0 0 24 24"
						stroke="currentColor"
					>
						<path
							stroke-linecap="round"
							stroke-linejoin="round"
							stroke-width="2"
							d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.3 2.3c-.6.6-.2 1.7.7 1.7H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
						/>
					</svg>

					{#if $cartCount > 0}
						<span
							class="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-red-600 text-xs font-bold text-white"
						>
							{$cartCount}
						</span>
					{/if}
				</a>
			</div>
		</div>
	</div>
</nav>
