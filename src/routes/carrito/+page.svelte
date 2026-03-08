<script lang="ts">
	import { cart, cartTotal } from '$lib/stores/cart';
	import { formatCurrency } from '$lib/utils/formatters';
	import { goto } from '$app/navigation';
	import { toast } from 'svelte-sonner';

	function removeFromCart(productId: string) {
		cart.removeItem(productId);
	}

	function updateQuantity(productId: string, quantity: number, stock: number) {
		if (quantity < 1) return;
		if (quantity > stock) {
			toast.error(`No puedes agregar más de ${stock} unidades de este producto`);
			return;
		}
		cart.updateQuantity(productId, quantity);
	}

	function proceedToShipping() {
		if ($cart.items.length === 0) {
			toast.error('Tu carrito está vacío');
			return;
		}
		goto('/carrito/envio');
	}
</script>

<div class="min-h-screen bg-[#0D1117] py-8">
	<div class="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">

		<div class="overflow-hidden rounded-lg border border-[#30363d] bg-[#161B22] shadow-xl">
			<div class="border-b border-[#30363d] p-6">
				<h1 class="text-2xl font-bold text-white">Tu Carrito de Compras</h1>
			</div>

			{#if $cart.items.length === 0}
				<div class="p-8 text-center">
					<h3 class="mb-2 text-lg font-semibold text-white">Tu carrito está vacío</h3>
					<p class="mb-4 text-gray-400">Agrega algunos mangas increíbles a tu carrito</p>

					<a
						href="/catalogo"
						class="inline-block rounded-lg bg-red-600 px-6 py-2 text-white transition hover:bg-red-700"
					>
						Explorar Catálogo
					</a>
				</div>
			{:else}
				<div class="p-6 text-white">
					{#each $cart.items as item (item.product.id)}
						<div class="flex items-center gap-4 border-b border-[#30363d] py-4 last:border-b-0">

							<img
								src={item.product.image}
								alt={item.product.title}
								class="h-20 w-16 rounded-lg border border-[#30363d] object-cover"
							/>


							<div class="flex-1">
								<h3 class="font-semibold text-white">{item.product.title}</h3>
								<p class="text-sm text-gray-400">{item.product.author}</p>
								<p class="font-bold text-red-500">
									{formatCurrency(item.product.price)}
								</p>
							</div>


							<div class="flex items-center space-x-2">
								<button
									on:click={() =>
										updateQuantity(item.product.id, item.quantity - 1, item.product.stock)}
									class="flex h-8 w-8 items-center justify-center rounded-full border border-[#30363d] bg-[#0D1117] text-gray-300 transition hover:bg-[#1a1f25] hover:text-white"
								>
									−
								</button>

								<span class="w-8 text-center font-semibold">{item.quantity}</span>

								<button
									on:click={() =>
										updateQuantity(item.product.id, item.quantity + 1, item.product.stock)}
									class="flex h-8 w-8 items-center justify-center rounded-full border border-[#30363d] bg-[#0D1117] text-gray-300 transition hover:bg-[#1a1f25] hover:text-white"
								>
									+
								</button>
							</div>


							<div class="text-right">
								<p class="font-bold text-gray-300">
									{formatCurrency(item.product.price * item.quantity)}
								</p>

								<button
									on:click={() => removeFromCart(item.product.id)}
									class="text-sm text-red-500 transition hover:text-red-400"
								>
									Eliminar
								</button>
							</div>
						</div>
					{/each}


					<div class="mt-6 border-t border-[#30363d] pt-6">
						<div class="mb-4 flex items-center justify-between">
							<span class="text-lg font-semibold text-gray-300">Total:</span>
							<span class="text-2xl font-bold text-red-500">
								{formatCurrency($cartTotal)}
							</span>
						</div>

						<!-- BOTÓN DARK -->
						<button
							on:click={proceedToShipping}
							class="w-full rounded-lg bg-red-600 px-6 py-3 text-lg font-semibold text-white shadow-md transition hover:bg-red-700 hover:shadow-xl"
						>
							Proceder al Envío
						</button>
					</div>
				</div>
			{/if}
		</div>
	</div>
</div>
