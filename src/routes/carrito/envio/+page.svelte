<script lang="ts">
	import { onMount } from 'svelte';
	import { goto } from '$app/navigation';
	import { toast } from 'svelte-sonner';
	import { auth } from '$lib/stores/auth';
	import { getUserAddresses, createAddress } from '$lib/services/address';
	import { COUNTRIES, REGIONS, COMMUNES } from '$lib/data/chile';

	let addresses: any[] = [];
	let addressesLoading = false;
	let selectedAddressId: string | 'new' | null = null;

	let address = {
		country: 'Chile',
		region: '',
		province: '',
		district: '',
		street: '',
		number: '',
		aditional_information: ''
	};

	let addressErrors = {
		country: '',
		region: '',
		province: '',
		district: '',
		street: '',
		number: ''
	};

	let currentUser: any = null;
	auth.subscribe((value) => (currentUser = value.user));

	onMount(async () => {
		if (!currentUser || !currentUser.id) return goto('/auth/login');
		await loadAddresses(currentUser.id);
	});

	async function loadAddresses(userId: string) {
		try {
			addressesLoading = true;
			const list = await getUserAddresses(userId);
			addresses = list ?? [];

			if (addresses.length > 0) {
				const last = addresses[0];
				selectedAddressId = last.id;
				address = {
					country: last.country || 'Chile',
					region: last.region || '',
					province: last.province || '',
					district: last.district || '',
					street: last.street || '',
					number: last.number || '',
					aditional_information: last.aditional_information || ''
				};
			} else {
				selectedAddressId = 'new';
			}
		} catch {
			toast.error('Error cargando tus direcciones');
		} finally {
			addressesLoading = false;
		}
	}

	$: communesForRegion =
		address.country === 'Chile' && address.region
			? COMMUNES.filter((c) => c.regionCode === address.region)
			: [];

	function resetErrors() {
		addressErrors = {
			country: '',
			region: '',
			province: '',
			district: '',
			street: '',
			number: ''
		};
	}

	function validate() {
		resetErrors();
		let valid = true;

		if (!address.country) {
			addressErrors.country = 'Selecciona un país';
			valid = false;
		}

		if (address.country === 'Chile') {
			if (!address.region) {
				addressErrors.region = 'Selecciona una región';
				valid = false;
			}
			if (!address.district) {
				addressErrors.district = 'Selecciona una comuna';
				valid = false;
			}
		} else {
			if (!address.region) {
				addressErrors.region = 'Ingresa una región/estado';
				valid = false;
			}
			if (!address.district) {
				addressErrors.district = 'Ingresa una ciudad/comuna';
				valid = false;
			}
		}

		if (!address.province || address.province.trim().length < 2) {
			addressErrors.province = 'Ingresa una provincia válida';
			valid = false;
		}

		if (!address.street || address.street.trim().length < 3) {
			addressErrors.street = 'Ingresa una calle válida';
			valid = false;
		}

		if (!/^[0-9]{1,10}$/.test(address.number.toString())) {
			addressErrors.number = 'Ingresa un número válido';
			valid = false;
		}

		return valid;
	}

	function onCountry(e: Event) {
		const value = (e.target as HTMLSelectElement).value;
		address.country = value;
		address.region = '';
		address.district = '';
		resetErrors();
	}

	function onRegion(e: Event) {
		const value = (e.target as HTMLSelectElement).value;
		address.region = value;
		address.district = '';
		resetErrors();
	}

	function onCommune(e: Event) {
		const value = (e.target as HTMLSelectElement).value;
		address.district = value;
		resetErrors();
	}

	function goBack() {
		goto('/carrito');
	}

	async function continueToPayment() {
		if (addresses.length > 0 && selectedAddressId !== 'new') {
			const selected = addresses.find((a) => a.id === selectedAddressId);
			if (!selected) return toast.error('Dirección inválida');

			localStorage.setItem('checkout_address_id', selected.id);
			localStorage.setItem('checkout_address', JSON.stringify(selected));
			goto('/carrito/pago');
			return;
		}

		if (!validate()) {
			toast.error('Revisa los datos de tu dirección');
			return;
		}

		let regionName = address.region;
		let communeName = address.district;

		if (address.country === 'Chile') {
			const regionObj = REGIONS.find((r) => r.code === address.region);
			const communeObj = COMMUNES.find(
				(c) => c.name === address.district && c.regionCode === address.region
			);

			if (!regionObj || !communeObj) {
				toast.error('La región o comuna seleccionada no es válida');
				return;
			}

			regionName = regionObj.name;
			communeName = communeObj.name;
		}

		const payload = {
			country: address.country.trim(),
			region: regionName,
			province: address.province.trim(),
			district: communeName,
			street: address.street.trim(),
			number: address.number.toString().trim(),
			aditional_information: address.aditional_information.trim(),
			userId: currentUser.id
		};

		try {
			const newAddress = await createAddress(payload);

			localStorage.setItem('checkout_address_id', newAddress.id);
			localStorage.setItem('checkout_address', JSON.stringify(newAddress));

			addresses = await getUserAddresses(currentUser.id);

			goto('/carrito/pago');
		} catch (err) {
			console.error(err);
			toast.error('Error guardando la dirección');
		}
	}
</script>

<div class="min-h-screen bg-[#0D1117] py-8">
	<div class="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
		<div class="mb-8">
			<div class="flex items-center justify-center space-x-4 text-sm">
				<div class="flex items-center">
					<div
						class="flex h-8 w-8 items-center justify-center rounded-full bg-green-500 text-white"
					>
						1
					</div>
					<span class="ml-2 font-semibold text-green-400">Carrito</span>
				</div>
				<div class="h-0.5 w-12 bg-gray-700"></div>
				<div class="flex items-center">
					<div class="flex h-8 w-8 items-center justify-center rounded-full bg-red-600 text-white">
						2
					</div>
					<span class="ml-2 font-semibold text-red-500">Envío</span>
				</div>
				<div class="h-0.5 w-12 bg-gray-700"></div>
				<div class="flex items-center">
					<div
						class="flex h-8 w-8 items-center justify-center rounded-full bg-gray-700 text-gray-300"
					>
						3
					</div>
					<span class="ml-2 text-gray-400">Pago</span>
				</div>
			</div>
		</div>

		<div class="overflow-hidden rounded-lg border border-[#30363d] bg-[#161B22] shadow-xl">
			<div class="border-b border-[#30363d] p-6">
					<h2 class="text-xl font-bold text-white">Información de Envío</h2>
			</div>

			<div class="p-6 text-white">
				{#if addressesLoading}
					<p class="text-sm text-gray-400">Cargando direcciones...</p>
				{:else}
					{#if addresses.length > 0}
						<h3 class="mb-2 text-sm font-semibold text-gray-300">Tus direcciones</h3>

						{#each addresses as addr}
							<label
								class="flex cursor-pointer items-start gap-2 rounded border px-3 py-2 text-sm transition {selectedAddressId ===
								addr.id
									? 'border-red-500 bg-red-900/20'
									: 'border-[#30363d] hover:border-red-500'}"
							>
								<input type="radio" value={addr.id} bind:group={selectedAddressId} />
								<div>
									<p class="font-semibold text-white">
										{addr.street}{addr.number}, {addr.district}
									</p>
									<p class="text-xs text-gray-400">
										{addr.province}, {addr.region}, {addr.country}
									</p>
									{#if addr.aditional_information}<p class="text-xs text-gray-500">
											{addr.aditional_information}
										</p>{/if}
								</div>
							</label>
						{/each}

						<label
							class="mt-4 flex cursor-pointer items-center gap-2 rounded border px-3 py-2 text-sm {selectedAddressId ===
							'new'
								? 'border-red-500 bg-red-900/20'
								: 'border-dashed border-gray-500 hover:border-red-500'}"
						>
							<input type="radio" value="new" bind:group={selectedAddressId} />
							<span class="text-gray-300">Nueva dirección</span>
						</label>
					{:else}
						<p class="mb-4 text-sm text-gray-400">
							Aún no tienes direcciones guardadas. Ingresa una nueva dirección de envío.
						</p>
						{#if selectedAddressId !== 'new'}{(selectedAddressId = 'new')}{/if}
					{/if}

					{#if selectedAddressId === 'new'}
						<form class="mt-6 space-y-4">
							<div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
								<div>
									<label class="block text-sm font-medium text-gray-300">País *</label>
									<select
										class="w-full rounded-lg border border-[#30363d] bg-[#0D1117] px-3 py-2 text-white"
										bind:value={address.country}
										on:change={onCountry}
									>
										<option value="">Selecciona un país</option>
										{#each COUNTRIES as c}<option value={c}>{c}</option>{/each}
									</select>
									{#if addressErrors.country}<p class="mt-1 text-xs text-red-500">
											{addressErrors.country}
										</p>{/if}
								</div>

								<div>
									<label class="block text-sm font-medium text-gray-300">Región *</label>
									<select
										class="w-full rounded-lg border border-[#30363d] bg-[#0D1117] px-3 py-2 text-white disabled:opacity-60"
										bind:value={address.region}
										disabled={address.country !== 'Chile'}
										on:change={onRegion}
									>
										<option value="">Selecciona una región</option>
										{#each REGIONS as r}<option value={r.code}>{r.name}</option>{/each}
									</select>
									{#if addressErrors.region}<p class="mt-1 text-xs text-red-500">
											{addressErrors.region}
										</p>{/if}
								</div>
							</div>

							<div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
								<div>
									<label class="block text-sm font-medium text-gray-300">Provincia *</label>
									<input
										class="w-full rounded-lg border border-[#30363d] bg-[#0D1117] px-3 py-2 text-white"
										bind:value={address.province}
										placeholder="Provincia"
									/>
									{#if addressErrors.province}<p class="mt-1 text-xs text-red-500">
											{addressErrors.province}
										</p>{/if}
								</div>

								<div>
									<label class="block text-sm font-medium text-gray-300">Comuna *</label>
									{#if address.country === 'Chile'}
										<select
											class="w-full rounded-lg border border-[#30363d] bg-[#0D1117] px-3 py-2 text-white disabled:opacity-60"
											bind:value={address.district}
											disabled={!address.region}
											on:change={onCommune}
										>
											<option value="">Selecciona una comuna</option>
											{#each communesForRegion as c}<option value={c.name}>{c.name}</option>{/each}
										</select>
									{:else}
										<input
											class="w-full rounded-lg border border-[#30363d] bg-[#0D1117] px-3 py-2 text-white"
											bind:value={address.district}
											placeholder="Comuna o ciudad"
										/>
									{/if}
									{#if addressErrors.district}<p class="mt-1 text-xs text-red-500">
											{addressErrors.district}
										</p>{/if}
								</div>
							</div>

							<div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
								<div>
									<label class="block text-sm font-medium text-gray-300">Calle *</label>
									<input
										class="w-full rounded-lg border border-[#30363d] bg-[#0D1117] px-3 py-2 text-white"
										bind:value={address.street}
										placeholder="Ej: Av. Siempre Viva"
									/>
									{#if addressErrors.street}<p class="mt-1 text-xs text-red-500">
											{addressErrors.street}
										</p>{/if}
								</div>

								<div>
									<label class="block text-sm font-medium text-gray-300">Número *</label>
									<input
										class="w-full rounded-lg border border-[#30363d] bg-[#0D1117] px-3 py-2 text-white"
										bind:value={address.number}
										inputmode="numeric"
										placeholder="Ej: 742"
									/>
									{#if addressErrors.number}<p class="mt-1 text-xs text-red-500">
											{addressErrors.number}
										</p>{/if}
								</div>
							</div>

							<div>
								<label class="block text-sm font-medium text-gray-300">Información adicional</label>
								<textarea
									class="w-full rounded-lg border border-[#30363d] bg-[#0D1117] px-3 py-2 text-white"
									bind:value={address.aditional_information}
									rows="3"
									placeholder="Depto, referencias, etc."
								></textarea>
							</div>
						</form>
					{/if}
				{/if}

				<div class="mt-6 flex gap-4">
					<button
						on:click={goBack}
						class="flex-1 rounded-lg border border-red-600 bg-[#161B22] px-4 py-3 text-center font-semibold text-red-500 transition hover:border-red-500 hover:bg-[#1f2733] hover:text-red-400 hover:shadow-lg"
						>Volver</button
					>

					<button
						on:click={continueToPayment}
						class="flex-1 rounded-lg bg-red-600 px-4 py-3 text-center font-semibold text-white shadow-md transition hover:bg-red-700 hover:shadow-xl"
						>Continuar al Pago</button
					>
				</div>
			</div>
		</div>
	</div>
</div>
