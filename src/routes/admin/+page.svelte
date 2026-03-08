<script lang="ts">
	import { onMount } from 'svelte';
	import {
		getDashboardStats,
		getAdminMangas,
		getAdminUsers,
		getAdminStock
	} from '$lib/services/admin';
	import { toast } from 'svelte-sonner';

	interface StockItem {
		book_series?: { name: string };
		manga?: { name: string };
		volumen?: number;
		stock: number;
	}

	interface DashboardStats {
		totalMangas: number;
		totalUsers: number;
		totalStock: number;
		lowStock: StockItem[];
	}

	interface Manga {
		name: string;
		genre: string;
	}

	interface User {
		name: string;
		surname: string;
		email: string;
	}

	let loading = true;

	let stats: DashboardStats = {
		totalMangas: 0,
		totalUsers: 0,
		totalStock: 0,
		lowStock: []
	};

	let mangas: Manga[] = [];
	let users: User[] = [];

	let weeklyData = [
		{ day: 'Lun', pedidos: 12, ventas: 95000 },
		{ day: 'Mar', pedidos: 10, ventas: 87000 },
		{ day: 'Mié', pedidos: 14, ventas: 112000 },
		{ day: 'Jue', pedidos: 8, ventas: 64000 },
		{ day: 'Vie', pedidos: 11, ventas: 89000 },
		{ day: 'Sáb', pedidos: 6, ventas: 53000 },
		{ day: 'Dom', pedidos: 5, ventas: 46000 }
	];

	onMount(async () => {
		try {
			const [dashboard, allMangas, allUsers, allStock] = await Promise.all([
				getDashboardStats(),
				getAdminMangas(),
				getAdminUsers(),
				getAdminStock()
			]);

			stats = dashboard;


			mangas = allMangas.slice(-5);
			users = allUsers.slice(-5);
		} catch (e: any) {
			toast.error(e.message || 'Error al cargar datos');
		} finally {
			loading = false;
		}
	});

	const totalVentasSemana = weeklyData.reduce((acc, d) => acc + d.ventas, 0);
	const totalPedidosSemana = weeklyData.reduce((acc, d) => acc + d.pedidos, 0);
	const ventasSemanaAnterior = 540000;
	const pedidosSemanaAnterior = 55;
	const diffVentas = ((totalVentasSemana - ventasSemanaAnterior) / ventasSemanaAnterior) * 100;
	const diffPedidos = ((totalPedidosSemana - pedidosSemanaAnterior) / pedidosSemanaAnterior) * 100;

	function normalizeTitle(tome: any) {
		return tome.manga?.name || tome.book_series?.name || 'Sin título';
	}

	function getVolumen(tome: any) {
		return tome.volumen ?? '-';
	}
</script>

<div class="space-y-6">
	<h1 class="text-2xl font-semibold text-gray-900">Panel de administración</h1>

	{#if loading}
		<div class="rounded-lg bg-white p-6 text-gray-500 shadow">Cargando estadísticas...</div>
	{:else}
		<div class="grid grid-cols-1 gap-4 md:grid-cols-3">
			<div class="rounded-xl bg-gradient-to-r from-red-500 to-red-600 p-5 text-white shadow">
				<p class="text-sm opacity-80">Mangas registrados</p>
				<p class="text-3xl font-bold">{stats.totalMangas}</p>
			</div>

			<div class="rounded-xl bg-gradient-to-r from-blue-500 to-blue-600 p-5 text-white shadow">
				<p class="text-sm opacity-80">Usuarios registrados</p>
				<p class="text-3xl font-bold">{stats.totalUsers}</p>
			</div>

			<div
				class="rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-600 p-5 text-white shadow"
			>
				<p class="text-sm opacity-80">Stock total</p>
				<p class="text-3xl font-bold">{stats.totalStock}</p>
			</div>
		</div>

		<div class="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
			<div class="rounded-lg bg-white p-5 shadow">
				<h2 class="mb-3 flex items-center gap-2 text-lg font-semibold text-red-600">
					Alertas de stock bajo
				</h2>

				{#if stats.lowStock.length > 0}
					<div class="overflow-x-auto">
						<table class="min-w-full divide-y divide-gray-200 text-sm">
							<thead class="bg-red-50 text-red-700">
								<tr>
									<th class="px-3 py-2 text-left">Manga</th>
									<th class="px-3 py-2 text-left">Volumen</th>
									<th class="px-3 py-2 text-left">Stock</th>
								</tr>
							</thead>
							<tbody class="divide-y divide-gray-100">
								{#each stats.lowStock as item}
									<tr class="transition hover:bg-red-50">
										<td class="px-3 py-2 font-medium">{normalizeTitle(item)}</td>
										<td class="px-3 py-2">{getVolumen(item)}</td>
										<td class="px-3 py-2 font-semibold text-red-600">{item.stock}</td>
									</tr>
								{/each}
							</tbody>
						</table>
					</div>
				{:else}
					<p class="mt-2 text-sm text-gray-500">No hay alertas actualmente</p>
				{/if}
			</div>

			<div class="rounded-lg bg-white p-5 shadow">
				<h2 class="mb-3 font-semibold text-gray-800">Resumen rápido</h2>
				<ul class="space-y-1 text-sm text-gray-700">
					<li><span class="font-semibold">Mangas:</span> {stats.totalMangas}</li>
					<li><span class="font-semibold">Usuarios:</span> {stats.totalUsers}</li>
					<li><span class="font-semibold">Stock total:</span> {stats.totalStock}</li>
					<li>
						<span class="font-semibold">Promedio stock:</span>
						{stats.totalMangas > 0 ? Math.round(stats.totalStock / stats.totalMangas) : 0}
					</li>
				</ul>
			</div>
		</div>

		<div class="mt-6 rounded-lg bg-white p-5 shadow">
			<div class="mb-4 flex items-center justify-between">
				<h2 class="font-semibold text-gray-800">Ventas y pedidos semanales</h2>
				<div class="text-sm">
					<span
						class={diffVentas >= 0 ? 'font-semibold text-green-600' : 'font-semibold text-red-600'}
					>
						Ventas {diffVentas.toFixed(1)}%
					</span>
					<span class="ml-3">
						<span
							class={diffPedidos >= 0
								? 'font-semibold text-green-600'
								: 'font-semibold text-red-600'}
						>
							Pedidos {diffPedidos.toFixed(1)}%
						</span>
					</span>
				</div>
			</div>

			<!-- Gráfico de barras hecho con Tailwind -->
			<div class="flex h-40 items-end space-x-2">
				{#each weeklyData as d}
					<div class="flex flex-1 flex-col items-center">
						<div
							class="w-4 rounded-t bg-red-500 transition-all duration-700"
							style="height: {d.ventas / 2000}px"
						></div>
						<p class="mt-2 text-xs text-gray-600">{d.day}</p>
					</div>
				{/each}
			</div>
		</div>


		<div class="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
			<div class="rounded-lg bg-white p-5 shadow">
				<h2 class="mb-3 font-semibold text-gray-800">Últimos mangas añadidos</h2>
				{#if mangas.length > 0}
					<ul class="space-y-1 text-sm">
						{#each mangas as m}
							<li class="flex justify-between border-b pb-1">
								<span>{m.name}</span>
								<span class="text-gray-500">{m.genre}</span>
							</li>
						{/each}
					</ul>
				{:else}
					<p class="text-sm text-gray-500">No hay mangas recientes.</p>
				{/if}
			</div>

			<div class="rounded-lg bg-white p-5 shadow">
				<h2 class="mb-3 font-semibold text-gray-800">Últimos usuarios registrados</h2>
				{#if users.length > 0}
					<ul class="space-y-1 text-sm">
						{#each users as u}
							<li class="flex justify-between border-b pb-1">
								<span>{u.name} {u.surname}</span>
								<span class="text-gray-500">{u.email}</span>
							</li>
						{/each}
					</ul>
				{:else}
					<p class="text-sm text-gray-500">No hay usuarios recientes.</p>
				{/if}
			</div>
		</div>

		<div class="mt-6 rounded-lg bg-white p-5 shadow">
			<h2 class="mb-3 font-semibold text-gray-800">Tendencias generales</h2>
			<div class="grid grid-cols-2 gap-4 text-sm text-gray-700 md:grid-cols-4">
				<div class="rounded-lg border p-3">
					<p class="font-semibold text-emerald-600">+12%</p>
					<p>Incremento de usuarios</p>
				</div>
				<div class="rounded-lg border p-3">
					<p class="font-semibold text-red-600">-3%</p>
					<p>Baja en pedidos</p>
				</div>
				<div class="rounded-lg border p-3">
					<p class="font-semibold text-blue-600">+5%</p>
					<p>Aumento de mangas nuevos</p>
				</div>
				<div class="rounded-lg border p-3">
					<p class="font-semibold text-yellow-600">+8%</p>
					<p>Stock renovado</p>
				</div>
			</div>
		</div>
	{/if}
</div>
