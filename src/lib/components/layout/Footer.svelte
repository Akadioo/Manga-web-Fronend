<script lang="ts">
	import { APP_CONFIG } from '$lib/constants';
</script>

<footer class="border-t border-gray-800 bg-[#0B0F14] py-10 text-gray-300">
	<div class="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 md:grid-cols-3">
		<div>
			<h3 class="mb-3 text-2xl font-bold text-white">{APP_CONFIG.name}</h3>
			<p class="text-sm text-gray-400">
				Tu tienda online de mangas, figuras y coleccionables. ¡Explora tus series favoritas y
				completa tu colección!
			</p>
		</div>

		<div>
			<h4 class="mb-4 text-lg font-semibold text-white">Navegación</h4>
			<ul class="space-y-2 text-sm">
				<li><a href="/" class="transition-colors hover:text-red-500">Inicio</a></li>
				<li><a href="/catalogo" class="transition-colors hover:text-red-500">Catálogo</a></li>
				<li><a href="/contacto" class="transition-colors hover:text-red-500">Contacto</a></li>
			</ul>
		</div>

		<div>
			<h4 class="mb-4 text-lg font-semibold text-white">Síguenos</h4>
			<ul class="space-y-2 text-sm">
				<li>
					<a href="https://instagram.com" class="transition-colors hover:text-red-500">Instagram</a>
				</li>
				<li>
					<a href="https://facebook.com" class="transition-colors hover:text-red-500">Facebook</a>
				</li>
				<li>
					<a href="https://twitter.com" class="transition-colors hover:text-red-500">Twitter / X</a>
				</li>
			</ul>
		</div>
	</div>

	<div class="mt-6 border-t border-gray-800 pt-5 text-center text-sm text-gray-500">
		© {new Date().getFullYear()}
		{APP_CONFIG.name}. Todos los derechos reservados.
	</div>
</footer>
