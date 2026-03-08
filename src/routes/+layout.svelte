<script lang="ts">
	import '../app.css';
	import { mobileMenuOpen } from '$lib/stores/ui';
	import Navbar from '$lib/components/layout/Navbar.svelte';
	import Footer from '$lib/components/layout/Footer.svelte';
	import { auth } from '$lib/stores/auth';
	import { onMount } from 'svelte';

	onMount(() => {
		auth.initFromStorage();
	});
</script>

<!-- FIX: min-h-screen REMOVIDO -->
<div class="flex min-h-0 flex-col bg-gray-900">
	<Navbar />

	{#if $mobileMenuOpen}
		<div class="fixed inset-0 z-40 lg:hidden">
			<!-- svelte-ignore a11y_click_events_have_key_events -->
			<!-- svelte-ignore a11y_no_static_element_interactions -->
			<!-- svelte-ignore element_invalid_self_closing_tag -->
			<div
				class="bg-opacity-25 fixed inset-0 bg-black"
				on:click={() => ($mobileMenuOpen = false)}
			/>
		</div>
	{/if}

	<main class="flex-1">
		<slot />
	</main>

	<Footer />
</div>
