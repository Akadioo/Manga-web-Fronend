<script lang="ts">
	import { onMount } from 'svelte';
	import { goto } from '$app/navigation';
	import { cart, cartTotal } from '$lib/stores/cart';
	import { auth } from '$lib/stores/auth';
	import { toast } from 'svelte-sonner';
	import { API_URL } from '$lib/config/config';


	import mpLogo from '$lib/assets/mercadopagologo.png';

	import type { CartItem } from '$lib/stores/cart';
	import type { User } from '$lib/types';

	type Session = {
		user: User | null;
		sessionToken: string | null;
	};

	let items: CartItem[] = [];
	let total = 0;

	let processing = false;
	let processingClick = false;

	onMount(() => {
		items = $cart.items;
		total = $cartTotal;

		if (!items.length) goto('/carrito');

		const address = localStorage.getItem('checkout_address');
		if (!address) {
			toast.error('Selecciona una dirección antes de pagar');
			goto('/carrito/envio');
		}
	});

	async function payWithMP(event: MouseEvent) {
		if (processingClick) return;
		processingClick = true;
		processing = true;

		event.currentTarget?.removeEventListener('click', payWithMP as unknown as EventListener);

		const btn = event.currentTarget as HTMLButtonElement;
		if (btn) btn.style.pointerEvents = 'none';

		try {
			const session: Session = $auth;
			const user = session.user;

			if (!user?.id) {
				toast.error('Debes iniciar sesión');
				return goto('auth/login');
			}

			const addressStored = JSON.parse(localStorage.getItem('checkout_address') || 'null');
			if (!addressStored) {
				toast.error('No se encontró dirección válida');
				return goto('/carrito/envio');
			}

			let addressId = localStorage.getItem('checkout_address_id');

			if (addressId === 'new') {
				const res = await fetch(`${API_URL}/addresses`, {
					method: 'POST',
					headers: {
						'Content-Type': 'application/json',
						Authorization: `Bearer ${session.sessionToken}`
					},
					body: JSON.stringify({
						...addressStored,
						userId: user.id
					})
				});

				const newAddr = await res.json();
				if (!res.ok) throw new Error('No se pudo crear la dirección');

				addressId = newAddr.id;
				localStorage.setItem('checkout_address_id', newAddr.id);
				localStorage.setItem('checkout_address', JSON.stringify(newAddr));
			}

			const details = items.map((item) => ({
				tomeId: item.product.id,
				quantity: item.quantity,
				unitPrice: item.product.price
			}));

			const orderPayload = {
				userId: user.id,
				addressId,
				type: 'Boleta',
				paymentGateway: 'MercadoPago',
				totalPrice: total,
				paymentStatus: 'Pending',
				details
			};

			const orderRes = await fetch(`${API_URL}/orders`, {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json',
					Authorization: `Bearer ${session.sessionToken}`
				},
				body: JSON.stringify(orderPayload)
			});

			const orderData = await orderRes.json();
			if (!orderRes.ok) throw new Error(orderData.message);

			const prefRes = await fetch(`${API_URL}/payments/create-preference`, {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json',
					Authorization: `Bearer ${session.sessionToken}`
				},
				body: JSON.stringify({
					orderId: orderData.id,
					name: `${user.name ?? ''} ${user.surname ?? ''}`,
					items: items.map((item, idx) => ({
						id: `item-${idx + 1}`,
						title: item.product.title,
						quantity: item.quantity,
						unit_price: item.product.price
					}))
				})
			});

			const pref = await prefRes.json();
			if (!pref.init_point) throw new Error('No se pudo iniciar el pago');

			window.location.assign(pref.init_point);
		} catch (error: any) {
			console.error(error);
			toast.error(error?.message ?? 'Error procesando el pago');

			processingClick = false;
			processing = false;
			(event.currentTarget as HTMLButtonElement).style.pointerEvents = 'auto';
		}
	}
</script>

<div class="min-h-screen bg-[#0D1117] py-8">
	<div class="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
		{#if processing}
			<div class="py-20 text-center text-white">
				<div
					class="mx-auto mb-6 h-16 w-16 animate-spin rounded-full border-4 border-gray-600 border-t-red-600"
				></div>
				<p class="text-lg font-semibold text-gray-300">Procesando pago con MercadoPago…</p>
			</div>
		{:else}
			<div class="overflow-hidden rounded-lg border border-[#30363d] bg-[#161B22] shadow-xl">
				<div class="border-b border-[#30363d] p-6">
					<h2 class="text-xl font-bold text-white">Método de Pago</h2>
				</div>

				<div class="p-6 text-white">
					<button
						on:click|once={payWithMP}
						class="flex w-full items-center justify-center gap-6 rounded-lg bg-[#009EE3] px-6 py-4 text-lg font-semibold text-white shadow-lg transition hover:bg-[#0088c2]"
						style="pointer-events: {processingClick ? 'none' : 'auto'};"
					>
						<img src={mpLogo} alt="MercadoPago" class="h-14 w-auto" />
						<span class="text-xl font-bold">Pagar con MercadoPago</span>
					</button>
				</div>
			</div>
		{/if}
	</div>
</div>
