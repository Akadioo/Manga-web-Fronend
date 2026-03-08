<script lang="ts">
	import { onMount } from 'svelte';
	import { getAllOrders, getOrderById } from '$lib/services/orders';
	import { toast } from 'svelte-sonner';
	import { API_URL, APP_TOKEN } from '$lib/config/config';
	import { getAdminMangas } from '$lib/services/admin';

	let orders: any[] = [];
	let filtered: any[] = [];

	let search = '';
	let filterField = 'codigo';
	let filterText = '';
	let loading = true;

	let showModal = false;
	let selectedOrder: any = null;

	
	let tomeTitles: Record<string, string> = {};


	let mangaEditorials: Record<string, string> = {};


	async function loadEditorials() {
		try {
			const mangas = await getAdminMangas();
			for (const m of mangas) {
				mangaEditorials[m.name] = m.editorial?.name ?? 'Sin editorial';
			}
		} catch (err) {
			console.error('Error cargando editoriales', err);
		}
	}

	
	async function fetchTomeInfo(tomeId: string) {
		if (tomeTitles[tomeId]) return tomeTitles[tomeId];

		try {
			const res = await fetch(`${API_URL}/tomes/${tomeId}`, {
				headers: { Authorization: `Bearer ${APP_TOKEN}` }
			});
			if (!res.ok) return 'Sin título';

			const data = await res.json();
			const title = data.manga?.name ?? 'Sin título';
			tomeTitles[tomeId] = title;
			return title;
		} catch {
			return 'Sin título';
		}
	}

	
	onMount(async () => {
		try {
			await loadEditorials();

			const list = await getAllOrders();

			orders = list.map((o: any) => ({
				id: o.id,
				code: o.code ?? `ORD-${o.id.substring(0, 8).toUpperCase()}`,
				customerName: `${o.user?.name ?? ''} ${o.user?.surname ?? ''}`.trim() || 'Sin nombre',
				date: o.orderDate?.split('T')[0] ?? 'N/A',
				total: o.totalPrice ?? 0,
				
				status: (o.status ?? 'PENDING').toLowerCase()
			}));

			filtered = [...orders];
		} catch (e) {
			console.error(e);
			toast.error('Error cargando órdenes');
		} finally {
			loading = false;
		}
	});

	function applyFilters() {
		let data = [...orders];

		if (search.trim() !== '') {
			const q = search.toLowerCase();
			data = data.filter(
				(o) =>
					(o.code || '').toLowerCase().includes(q) ||
					(o.customerName || '').toLowerCase().includes(q) ||
					(o.status || '').toLowerCase().includes(q)
			);
		}

		if (filterText.trim() !== '') {
			const q = filterText.toLowerCase();
			data = data.filter((o) => {
				if (filterField === 'codigo') return (o.code || '').toLowerCase().includes(q);
				if (filterField === 'cliente') return (o.customerName || '').toLowerCase().includes(q);
				if (filterField === 'fecha') return (o.date || '').toLowerCase().includes(q);
				if (filterField === 'estado') return (o.status || '').toLowerCase().includes(q);
				if (filterField === 'total') return String(o.total).includes(filterText);
				return true;
			});
		}

		filtered = data;
	}

	
	function getStatusDisplay(s: string) {
		const status = s?.toLowerCase();
		switch (status) {
			case 'pending':
			case 'pendiente':
				return { text: ' Pendiente', color: 'text-yellow-500' };
			case 'paid':
			case 'pagado':
				return { text: 'Pagado', color: 'text-green-600' };
			case 'sent':
			case 'enviado':
				return { text: 'Enviado', color: 'text-blue-500' };
			default:
				
				return { text: s?.toUpperCase?.() ?? s, color: 'text-gray-500' };
		}
	}

	
	async function viewOrder(id: string) {
		try {
			const data = await getOrderById(id);
			selectedOrder = data;

			for (const item of selectedOrder.details) {
				await fetchTomeInfo(item.tome.id);
			}

			showModal = true;
		} catch (error) {
			console.error(error);
			toast.error('No se pudo cargar el detalle de la orden');
		}
	}

	function closeModal() {
		showModal = false;
		selectedOrder = null;
	}
</script>

<!-- ============================
			TABLA PRINCIPAL
============================ -->
<div class="space-y-6">
	<h1 class="text-xl font-semibold text-gray-900">Pedidos</h1>

	{#if loading}
		<p class="text-gray-500">Cargando pedidos...</p>
	{:else}
		<!-- FILTROS -->
		<div class="flex items-center gap-2">
			<select bind:value={filterField} class="rounded-md border bg-white px-2 py-1 text-sm">
				<option value="codigo">Código pedido</option>
				<option value="cliente">Cliente</option>
				<option value="fecha">Fecha</option>
				<option value="estado">Estado</option>
				<option value="total">Total</option>
			</select>

			<input
				bind:value={filterText}
				on:input={applyFilters}
				placeholder="Filtros avanzados"
				class="w-60 rounded-md border bg-white px-2 py-1 text-sm"
			/>
		</div>

		<!-- TABLA -->
		<div class="overflow-hidden rounded-lg bg-white shadow">
			<table class="w-full text-sm">
				<thead class="bg-gray-50 text-gray-500">
					<tr>
						<th class="px-4 py-2 text-left">Código pedido</th>
						<th class="px-4 py-2 text-left">Cliente</th>
						<th class="px-4 py-2 text-left">Fecha</th>
						<th class="px-4 py-2 text-left">Total</th>
						<th class="px-4 py-2 text-left">Estado</th>
						<th class="px-4 py-2 text-right">Acciones</th>
					</tr>
				</thead>

				<tbody>
					{#each filtered as order}
						{@const st = getStatusDisplay(order.status)}

						<tr class="border-t">
							<td class="px-4 py-2">{order.code}</td>
							<td class="px-4 py-2">{order.customerName}</td>
							<td class="px-4 py-2">{order.date}</td>
							<td class="px-4 py-2">${order.total}</td>

							<td class="px-4 py-2 {st.color}">{st.text}</td>

							<td class="space-x-2 px-4 py-2 text-right">
								<button
									on:click={() => viewOrder(order.id)}
									class="rounded bg-gray-100 px-3 py-1 text-xs"
								>
									ver
								</button>
							</td>
						</tr>
					{/each}
				</tbody>
			</table>
		</div>
	{/if}
</div>

<!-- ============================
			MODAL DETALLE
============================ -->
{#if showModal}
	<div class="fixed inset-0 flex items-center justify-center bg-black/40 backdrop-blur-sm">
		<div class="animate-fadeIn w-full max-w-2xl rounded-xl bg-white p-6 shadow-2xl">
			<!-- HEADER -->
			<div class="mb-4 flex items-center justify-between">
				<h2 class="text-2xl font-bold text-gray-800">Detalle de la Orden</h2>

				<button
					on:click={closeModal}
					class="rounded-full bg-red-100 p-2 text-red-600 hover:bg-red-200"
				>
					✕
				</button>
			</div>

			<!-- DATOS -->
			<div class="space-y-1 text-gray-700">
				<p><strong>Código:</strong> {selectedOrder.code ?? selectedOrder.id}</p>
				<p><strong>Cliente:</strong> {selectedOrder.user?.name} {selectedOrder.user?.surname}</p>
				<p><strong>Fecha:</strong> {selectedOrder.orderDate?.split('T')[0]}</p>

				<div class="mt-2">
					<span
						class="inline-block rounded-full px-3 py-1 text-xs font-semibold
							{selectedOrder.status === 'PAID'
							? 'bg-green-100 text-green-700'
							: selectedOrder.status === 'PENDING'
								? 'bg-yellow-100 text-yellow-700'
								: selectedOrder.status === 'CANCELED'
									? 'bg-red-100 text-red-700'
									: 'bg-blue-100 text-blue-700'}"
					>
						{selectedOrder.status}
					</span>
				</div>
			</div>

			<!-- PRODUCTOS -->
			<h3 class="mt-6 mb-2 text-lg font-semibold text-gray-800">Productos</h3>

			<div class="space-y-3">
				{#each selectedOrder.details as d}
					<div class="flex items-center gap-4 rounded-lg border p-3 transition hover:bg-gray-50">
						<img
							src={d.tome.image_tomo_url}
							alt={`Portada del tomo ${d.tome.volumen} del manga ${
								tomeTitles[d.tome.id] ?? 'desconocido'
							}`}
							class="h-20 w-16 rounded-md border object-cover shadow-sm"
						/>

						<div class="flex-1">
							<p class="font-semibold text-gray-800">
								{tomeTitles[d.tome.id]} — Vol. {d.tome.volumen}
							</p>

							<p class="text-xs text-gray-500">
								Editorial: {mangaEditorials[tomeTitles[d.tome.id]] ?? 'Desconocida'}
							</p>

							<p class="text-sm text-gray-600">
								{d.quantity} unidad(es) x ${d.unitPrice}
							</p>

							<p class="mt-1 font-semibold text-gray-900">
								Subtotal: ${d.quantity * d.unitPrice}
							</p>
						</div>
					</div>
				{/each}
			</div>

			<!-- TOTAL -->
			<div class="mt-5 flex justify-end border-t pt-4">
				<p class="text-xl font-bold text-gray-900">
					Total: ${selectedOrder.totalPrice}
				</p>
			</div>

			<!-- CERRAR -->
			<div class="mt-4 flex justify-end">
				<button
					on:click={closeModal}
					class="rounded-lg bg-red-500 px-4 py-2 text-white shadow hover:bg-red-600"
				>
					Cerrar
				</button>
			</div>
		</div>
	</div>
{/if}

<style>
	@keyframes fadeIn {
		from {
			opacity: 0;
			transform: translateY(10px);
		}
		to {
			opacity: 1;
			transform: translateY(0);
		}
	}
	.animate-fadeIn {
		animation: fadeIn 0.25s ease-out;
	}
</style>
