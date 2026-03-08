<script lang="ts">
	let file: File | null = null;

	function handleFile(e: Event) {
		const target = e.target as HTMLInputElement;
		if (target.files && target.files.length > 0) {
			file = target.files[0];
		}
	}
</script>

<div class="space-y-6">
	<h1 class="text-xl font-semibold text-gray-900">Importar productos</h1>
	<div class="space-y-4 rounded-lg bg-white p-6 shadow">
		<input type="file" accept=".csv,.xlsx" on:change={handleFile} />
		<button class="rounded bg-red-600 px-4 py-2 text-white" disabled={!file}>
			Subir archivo
		</button>
		<p class="text-xs text-gray-500">Esto quedará listo cuando el consumer tenga el endpoint.</p>
	</div>
</div>
