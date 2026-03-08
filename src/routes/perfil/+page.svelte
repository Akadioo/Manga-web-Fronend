<script lang="ts">
	import { onMount } from 'svelte';
	import { auth } from '$lib/stores/auth';
	import { API_URL, APP_TOKEN } from '$lib/config/config';
	import { toast } from 'svelte-sonner';
	import { getAdminMangas } from '$lib/services/admin';

	let authState: any = null;
	let user: any = null;
	let token: string | null = null;

	let loadingOrders = false;
	let purchases: any[] = [];
	let activeSection: 'info' | 'orders' = 'orders';

	let email = '';
	let phone = '';
	let isSaving = false;

	let showModal = false;
	let selectedOrder: any = null;

	let mangaEditorials: Record<string, string> = {};
	let tomeTitles: Record<string, string> = {};

	const unsubscribe = auth.subscribe((value) => {
		authState = value;
		user = value.user;
		token = value.sessionToken;
	});

	async function loadEditorials() {
		try {
			const mangas = await getAdminMangas();
			for (const m of mangas) {
				mangaEditorials[m.name] = m.editorial?.name ?? 'Sin editorial';
			}
		} catch (e) {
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
		await auth.initFromStorage();
		user = authState?.user;
		token = authState?.sessionToken;

		await loadEditorials();

		if (user) {
			email = user.email || '';
			phone = user.phone || '';
			await loadOrders();
		}
	});

	async function saveProfile() {
		if (!token || !user?.id) return;
		isSaving = true;

		try {
			const res = await fetch(`${API_URL}/users/${user.id}`, {
				method: 'PATCH',
				headers: {
					'Content-Type': 'application/json',
					Authorization: `Bearer ${token}`
				},
				body: JSON.stringify({ email, phone })
			});

			if (!res.ok) throw new Error(await res.text());

			toast.success('Cambios guardados correctamente');
		} catch {
			toast.error('No se pudieron guardar los cambios');
		} finally {
			isSaving = false;
		}
	}

	async function loadOrders() {
		if (!token || !user?.id) return;

		loadingOrders = true;

		try {
			const res = await fetch(`${API_URL}/orders`, {
				headers: { Authorization: `Bearer ${token}` }
			});

			const data = await res.json();

			purchases = data.data.map((o: any) => ({
				id: o.id,
				orderDate: o.orderDate,
				total: o.totalPrice,
				status: o.status
			}));

			purchases.sort((a, b) => new Date(b.orderDate).getTime() - new Date(a.orderDate).getTime());
		} catch {
			toast.error('No se pudieron cargar tus compras');
		} finally {
			loadingOrders = false;
		}
	}

	function getStatusDisplay(s: string) {
		const status = s?.toLowerCase();
		switch (status) {
			case 'pending':
			case 'pendiente':
				return { text: 'Pendiente', color: 'text-yellow-500' };
			case 'paid':
			case 'pagado':
				return { text: 'Pagado', color: 'text-green-600' };
			case 'sent':
			case 'enviado':
				return { text: 'Enviado', color: 'text-blue-500' };
			default:
				return { text: s, color: 'text-gray-500' };
		}
	}

	async function viewOrder(orderId: string) {
		try {
			const res = await fetch(`${API_URL}/orders/${orderId}`, {
				headers: { Authorization: `Bearer ${token}` }
			});

			if (!res.ok) {
				throw new Error('No autorizado');
			}

			selectedOrder = await res.json();

			for (const item of selectedOrder.details) {
				await fetchTomeInfo(item.tome.id);
			}

			showModal = true;
		} catch (err) {
			toast.error('No se pudo cargar la orden');
		}
	}

	function closeModal() {
		showModal = false;
		selectedOrder = null;
	}
</script>

<div class="min-h-screen bg-[#0f172a] py-10 text-gray-100">
	<div class="mx-auto flex max-w-7xl flex-col gap-8 px-6 md:flex-row">
		<div class="space-y-4 md:w-1/3">
			<div class="rounded-xl bg-white p-6 text-center text-gray-900 shadow">
				<div
					class="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-gray-200 text-xl font-bold uppercase"
				>
					{user?.name?.[0]}{user?.surname?.[0]}
				</div>
				<h2 class="mt-3 text-lg font-semibold">{user?.name} {user?.surname}</h2>
				<p class="text-sm text-gray-500">{user?.email}</p>
			</div>

			<div class="divide-y divide-gray-200 rounded-xl bg-white text-gray-800 shadow">
				<button
					class="flex w-full px-4 py-3 hover:bg-gray-100"
					class:!bg-gray-100={activeSection === 'info'}
					on:click={() => (activeSection = 'info')}
				>
					Información personal
				</button>

				<button
					class="flex w-full px-4 py-3 hover:bg-gray-100"
					class:!bg-gray-100={activeSection === 'orders'}
					on:click={() => (activeSection = 'orders')}
				>
					Historial de compras
				</button>
			</div>
		</div>

		<div class="rounded-xl bg-white p-6 text-gray-900 shadow md:w-2/3">
			{#if activeSection === 'info'}
				<h2 class="mb-6 text-2xl font-semibold">Información personal</h2>

				<form on:submit|preventDefault={saveProfile} class="max-w-md space-y-6">
					<div>
						<label class="mb-1 block text-sm text-gray-700">Correo electrónico</label>
						<input
							bind:value={email}
							type="email"
							class="w-full rounded border px-3 py-2 text-gray-800 focus:ring-2 focus:ring-blue-500"
						/>
					</div>

					<div>
						<label class="mb-1 block text-sm text-gray-700">Teléfono</label>
						<input
							bind:value={phone}
							type="text"
							class="w-full rounded border px-3 py-2 text-gray-800 focus:ring-2 focus:ring-blue-500"
						/>
					</div>

					<button
						type="submit"
						class="mt-4 rounded px-4 py-2 text-white transition
						{isSaving
							? 'cursor-not-allowed bg-blue-400 opacity-70'
							: 'cursor-pointer bg-blue-600 hover:bg-blue-700'}"
						disabled={isSaving}
					>
						{isSaving ? 'Guardando...' : 'Guardar cambios'}
					</button>
				</form>

			{:else}
				<h2 class="mb-6 text-2xl font-semibold">Historial de compras</h2>

				{#if loadingOrders}
					<p>Cargando...</p>
				{:else if purchases.length === 0}
					<p>No tienes compras todavía.</p>
				{:else}
					<table class="w-full text-sm">
						<thead class="bg-gray-100 text-gray-800">
							<tr>
								<th class="px-3 py-2">ID Orden</th>
								<th class="px-3 py-2">Fecha</th>
								<th class="px-3 py-2">Total</th>
								<th class="px-3 py-2">Estado</th>
								<th class="px-3 py-2"></th>
							</tr>
						</thead>

						<tbody>
							{#each purchases as o}
								{@const st = getStatusDisplay(o.status)}

								<tr class="border-b">
									<td class="px-3 py-2 break-all">{o.id}</td>
									<td class="px-3 py-2">{new Date(o.orderDate).toLocaleDateString('es-CL')}</td>

									<td class="px-3 py-2 font-semibold text-green-600">
										${parseFloat(o.total).toLocaleString('es-CL')}
									</td>

									<td class="px-3 py-2 {st.color}">{st.text}</td>

									<td class="px-3 py-2">
										<button
											on:click={() => viewOrder(o.id)}
											class="rounded bg-gray-100 px-3 py-1 text-xs hover:bg-gray-200"
										>
											Ver
										</button>
									</td>
								</tr>
							{/each}
						</tbody>
					</table>
				{/if}
			{/if}
		</div>
	</div>
</div>

{#if showModal}
	<div class="fixed inset-0 flex items-center justify-center bg-black/40 backdrop-blur-sm">
		<div class="animate-fadeIn w-full max-w-2xl rounded-xl bg-white p-6">
			<div class="mb-4 flex justify-between">
				<h2 class="text-2xl font-bold">Detalle de la Orden</h2>

				<button on:click={closeModal} class="rounded-full bg-red-100 p-2 text-red-600">✕</button>
			</div>

			<p><strong>Código:</strong> {selectedOrder.code ?? selectedOrder.id}</p>
			<p><strong>Fecha:</strong> {selectedOrder.orderDate?.split('T')[0]}</p>

			<h3 class="mt-6 mb-2 text-lg font-semibold">Productos</h3>

			<div class="space-y-3">
				{#each selectedOrder.details as d}
					<div class="flex items-center gap-4 rounded-lg border p-3">
						<img src={d.tome.image_tomo_url} class="h-20 w-16 rounded border object-cover" />

						<div class="flex-1">
							<p class="font-semibold">
								{tomeTitles[d.tome.id]} — Vol. {d.tome.volumen}
							</p>

							<p class="text-sm text-gray-600">
								Editorial: {mangaEditorials[tomeTitles[d.tome.id]] ?? 'Sin editorial'}
							</p>

							<p class="text-sm">{d.quantity} unidad(es) x ${d.unitPrice}</p>
							<p class="mt-1 font-semibold">
								Subtotal: ${d.quantity * d.unitPrice}
							</p>
						</div>
					</div>
				{/each}
			</div>

			<div class="mt-5 flex justify-end border-t pt-4">
				<p class="text-xl font-bold">Total: ${selectedOrder.totalPrice}</p>
			</div>

			<div class="mt-4 flex justify-end">
				<button
					on:click={closeModal}
					class="rounded bg-red-500 px-4 py-2 text-white hover:bg-red-600"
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
