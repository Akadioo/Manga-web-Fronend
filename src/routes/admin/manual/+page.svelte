<script lang="ts">
	
</script>

<div class="space-y-6">
	<h1 class="text-xl font-semibold text-gray-900">
		Manual de Usuario – Panel de Administración MangaNoStore
	</h1>

	<!-- 1. INTRODUCCIÓN -->
	<div class="rounded-lg bg-white p-6 shadow">
		<h2 class="mb-3 text-lg font-semibold text-gray-800">
			1. ¿Qué es este panel y para qué sirve?
		</h2>
		<p class="text-sm leading-relaxed text-gray-700">
			Este panel es el “cerebro” de tu tienda. Aquí no compra nadie: aquí solo trabajas tú (o quien
			tú autorices) para mantener la tienda ordenada y funcionando.
		</p>
		<p class="mt-2 text-sm leading-relaxed text-gray-700">Desde este panel podrás:</p>
		<ul class="ml-6 list-disc space-y-1 text-sm text-gray-700">
			<li>Agregar y editar mangas y sus tomos.</li>
			<li>Controlar el stock (las unidades que tienes disponibles).</li>
			<li>Ver los pedidos que hacen tus clientes.</li>
			<li>Revisar qué usuarios se registran.</li>
			<li>Revisar reportes y hacer importaciones masivas de datos.</li>
		</ul>
		<p class="mt-2 text-sm leading-relaxed text-gray-700">
			Este manual está escrito pensando en alguien que no trabaja en informática. La idea es que,
			leyéndolo con calma, entiendas qué hace cada parte del panel y qué cosas es mejor no tocar sin
			estar seguro.
		</p>
	</div>

	<!-- 2. DASHBOARD -->
	<div class="rounded-lg bg-white p-6 shadow">
		<h2 class="mb-3 text-lg font-semibold text-gray-800">2. Dashboard (Pantalla de inicio)</h2>
		<p class="mb-2 text-sm leading-relaxed text-gray-700">
			El Dashboard es la primera pantalla que ves al entrar al panel. Piensa en ella como un
			“resumen del día” de tu tienda.
		</p>

		<p class="mb-1 text-sm leading-relaxed text-gray-700">Aquí puedes ver:</p>
		<ul class="ml-6 list-disc space-y-1 text-sm text-gray-700">
			<li><strong>Mangas registrados:</strong> cuántos títulos distintos tienes cargados.</li>
			<li><strong>Usuarios registrados:</strong> cuántas personas se han creado una cuenta.</li>
			<li><strong>Stock total:</strong> la suma de todas las unidades de todos los tomos.</li>
			<li><strong>Alertas de stock bajo:</strong> avisos cuando un tomo tiene pocas unidades.</li>
			<li><strong>Ventas y pedidos semanales:</strong> actividad reciente de la tienda.</li>
			<li><strong>Últimos mangas añadidos:</strong> lo último que agregaste al catálogo.</li>
			<li><strong>Últimos usuarios registrados:</strong> clientes nuevos.</li>
		</ul>

		<p class="mt-2 text-sm leading-relaxed text-gray-700">
			Si solo quieres “darle una mirada” a tu negocio, esta pantalla es suficiente para saber si
			todo está en orden o si necesitas revisar stock, nuevos usuarios o ventas.
		</p>
	</div>

	<!-- 3. EDITORIALES -->
	<div class="rounded-lg bg-white p-6 shadow">
		<h2 class="mb-3 text-lg font-semibold text-gray-800">3. Editoriales</h2>
		<p class="mb-2 text-sm leading-relaxed text-gray-700">
			Las editoriales son las empresas que publican los mangas (por ejemplo, Panini, Ivrea, Norma,
			etc.). En esta sección puedes mantener esa lista ordenada.
		</p>

		<p class="mb-1 text-sm leading-relaxed text-gray-700">Puedes:</p>
		<ul class="ml-6 list-disc space-y-1 text-sm text-gray-700">
			<li>
				<strong>Crear una editorial nueva</strong> cuando tengas mangas de una editorial que no existe
				aún.
			</li>
			<li>
				<strong>Editar una editorial</strong> si escribiste mal el nombre o quieres modificarlo.
			</li>
			<li><strong>Eliminar una editorial</strong> solo si ya no se usa en ningún manga.</li>
		</ul>

		<p class="mt-2 text-sm font-semibold text-red-600">
			Consejo importante: antes de borrar una editorial, revisa que no tenga mangas asociados. Si la
			eliminas y aún hay mangas que pertenecen a esa editorial, podrían quedar datos incoherentes.
		</p>
	</div>

	<!-- 4. MANGAS -->
	<div class="rounded-lg bg-white p-6 shadow">
		<h2 class="mb-3 text-lg font-semibold text-gray-800">4. Mangas (Catálogo principal)</h2>
		<p class="mb-2 text-sm leading-relaxed text-gray-700">
			Esta sección es el corazón del catálogo. Aquí administras cada serie de mangas que se muestra
			a los clientes.
		</p>

		<h3 class="mb-1 font-semibold text-gray-800">4.1 ¿Qué es un manga en el sistema?</h3>
		<p class="mb-2 text-sm leading-relaxed text-gray-700">
			Un “manga” es la obra completa (por ejemplo, “Chainsaw Man”, “One Piece”, “Naruto”). Dentro de
			cada manga hay varios tomos (volúmenes).
		</p>

		<h3 class="mb-1 font-semibold text-gray-800">4.2 Crear un manga paso a paso</h3>
		<ul class="ml-6 list-decimal space-y-1 text-sm text-gray-700">
			<li>En el menú izquierdo, entra a la opción “Mangas”.</li>
			<li>Haz clic en el botón “Crear manga”.</li>
			<li>Completa los datos básicos: nombre, autor, género, editorial e imagen.</li>
			<li>Revisa que todo esté bien escrito.</li>
			<li>Haz clic en “Guardar”.</li>
		</ul>
		<p class="mt-2 text-sm leading-relaxed text-gray-700">
			Después de esto, el manga quedará disponible para que puedas agregarle tomos dentro de la
			sección de tomos.
		</p>

		<h3 class="mt-3 mb-1 font-semibold text-gray-800">4.3 Editar un manga</h3>
		<p class="text-sm leading-relaxed text-gray-700">
			Si cometes un error o quieres actualizar información (por ejemplo, cambiar la imagen o
			corregir el autor), solo debes seleccionar el manga, abrirlo y guardar los cambios. La tienda
			se actualiza al instante.
		</p>

		<h3 class="mt-3 mb-1 font-semibold text-gray-800">4.4 Eliminar un manga</h3>
		<p class="text-sm leading-relaxed text-gray-700">
			Al eliminar un manga, el sistema también eliminará todos los tomos que pertenecen a ese manga.
			Esto se hace para que no queden tomos sueltos sin serie.
		</p>
		<p class="mt-2 text-sm font-semibold text-red-600">
			Advertencia importante: solo elimina mangas que estés seguro de que ya no necesitarás. Una vez
			eliminados el manga y sus tomos, no se pueden recuperar.
		</p>
	</div>

	<!-- 5. TOMOS -->
	<div class="rounded-lg bg-white p-6 shadow">
		<h2 class="mb-3 text-lg font-semibold text-gray-800">5. Tomos (Volúmenes individuales)</h2>
		<p class="mb-2 text-sm leading-relaxed text-gray-700">
			Los tomos son los volúmenes que realmente se venden (por ejemplo, “Chainsaw Man – Tomo 1”).
			Cada tomo tiene su propio precio, stock e imagen.
		</p>

		<h3 class="mb-1 font-semibold text-gray-800">5.1 Crear un tomo para un manga</h3>
		<ul class="ml-6 list-decimal space-y-1 text-sm text-gray-700">
			<li>Entra a “Tomos” en el menú.</li>
			<li>Busca el manga al que quieres agregarle un tomo.</li>
			<li>Haz clic en “Ver tomos” o “+ Nuevo tomo”.</li>
			<li>Completa los datos: volumen (número de tomo), ISBN, tipo, EAN, precio y stock.</li>
			<li>Sube la imagen de la portada del tomo.</li>
			<li>Haz clic en “Guardar”.</li>
		</ul>

		<p class="mt-2 text-sm leading-relaxed text-gray-700">
			A partir de ese momento, ese tomo ya podrá ser comprado por los clientes (si el stock es mayor
			que cero).
		</p>

		<h3 class="mt-3 mb-1 font-semibold text-gray-800">5.2 Editar un tomo</h3>
		<p class="text-sm leading-relaxed text-gray-700">
			Puedes ajustar datos como el precio, la cantidad de stock, la imagen o el tipo. Es útil cuando
			sube el precio o cuando quieres corregir un dato mal ingresado.
		</p>

		<h3 class="mt-3 mb-1 font-semibold text-gray-800">5.3 Eliminar un tomo</h3>
		<p class="text-sm leading-relaxed text-gray-700">
			Si eliminas un tomo, desaparece del catálogo y los clientes ya no podrán verlo ni comprarlo.
		</p>
		<p class="mt-2 text-sm font-semibold text-red-600">
			Advertencia: elimina tomos solo cuando estés seguro. Esta acción no se puede deshacer.
		</p>

		<h3 class="mt-3 mb-1 font-semibold text-gray-800">5.4 Búsqueda, filtros y orden</h3>
		<p class="mb-1 text-sm leading-relaxed text-gray-700">
			Para ayudarte a manejar muchos tomos, la pantalla incluye:
		</p>
		<ul class="ml-6 list-disc space-y-1 text-sm text-gray-700">
			<li>Buscador por nombre de manga.</li>
			<li>Filtros por volumen, tipo, ISBN o stock.</li>
			<li>Orden por precio, stock o número de tomo.</li>
		</ul>
		<p class="mt-2 text-sm leading-relaxed text-gray-700">
			Usar estos filtros te ayuda a encontrar rápido el tomo que quieres revisar o editar cuando la
			lista es larga.
		</p>
	</div>

	<!-- 6. USUARIOS -->
	<div class="rounded-lg bg-white p-6 shadow">
		<h2 class="mb-3 text-lg font-semibold text-gray-800">6. Usuarios</h2>
		<p class="mb-2 text-sm leading-relaxed text-gray-700">
			En esta pantalla puedes ver todas las personas que se han registrado en tu tienda. Normalmente
			no es necesario editar mucho aquí, pero sí sirve para revisar quiénes son tus clientes.
		</p>

		<p class="mt-2 text-sm font-semibold text-red-600">
			Advertencia: si un usuario tiene pedidos asociados, no debería eliminarse, ya que su
			información es importante para el historial de compras.
		</p>
	</div>

	<!-- 7. STOCK -->
	<div class="rounded-lg bg-white p-6 shadow">
		<h2 class="mb-3 text-lg font-semibold text-gray-800">7. Stock (Control de unidades)</h2>
		<p class="mb-2 text-sm leading-relaxed text-gray-700">
			El stock indica cuántas unidades de un tomo tienes disponibles para vender. Es muy importante
			que este número sea correcto, porque la tienda se basa en él para permitir o no más ventas.
		</p>

		<h3 class="mb-1 font-semibold text-gray-800">7.1 Ajustar stock manualmente</h3>
		<ul class="ml-6 list-decimal space-y-1 text-sm text-gray-700">
			<li>Busca el tomo cuyo stock quieras modificar.</li>
			<li>Ingresa el número real de unidades que tienes físicamente.</li>
			<li>Haz clic en “Guardar”.</li>
		</ul>

		<p class="mt-2 text-sm font-semibold text-red-600">
			Advertencia: si pones un número más alto del real, podrías vender más unidades de las que
			tienes. Si pone un número más bajo, perderás posibles ventas. Revisa siempre bien antes de
			guardar.
		</p>
	</div>

	<!-- 8. PEDIDOS -->
	<div class="rounded-lg bg-white p-6 shadow">
		<h2 class="mb-3 text-lg font-semibold text-gray-800">8. Pedidos (Órdenes de compra)</h2>
		<p class="mb-2 text-sm leading-relaxed text-gray-700">
			Cada vez que un cliente realiza una compra, se crea un pedido. Desde esta sección puedes ver
			qué compró, cuánto pagó y en qué estado está el pago.
		</p>

		<p class="mb-1 text-sm leading-relaxed text-gray-700">En cada pedido verás:</p>
		<ul class="ml-6 list-disc space-y-1 text-sm text-gray-700">
			<li>Nombre del cliente.</li>
			<li>Fecha del pedido.</li>
			<li>Monto total de la compra.</li>
			<li>Lista de tomos comprados y cantidades.</li>
			<li>Dirección seleccionada por el cliente.</li>
			<li>Estado del pago (approved, pending, rejected).</li>
		</ul>

		<h3 class="mt-3 mb-1 font-semibold text-gray-800">8.1 Estados del pago</h3>
		<ul class="ml-6 list-disc space-y-1 text-sm text-gray-700">
			<li><strong>approved:</strong> el cliente pagó correctamente.</li>
			<li><strong>pending:</strong> el pago todavía no se confirma.</li>
			<li><strong>rejected:</strong> el pago falló o fue rechazado.</li>
		</ul>

		<p class="mt-2 text-sm leading-relaxed text-gray-700">
			Lo normal es preparar y enviar solo los pedidos que están en estado “approved”.
		</p>
	</div>

	<!-- 9. REPORTES -->
	<div class="rounded-lg bg-white p-6 shadow">
		<h2 class="mb-3 text-lg font-semibold text-gray-800">9. Reportes</h2>
		<p class="text-sm leading-relaxed text-gray-700">
			Esta sección está pensada para obtener información más “numérica” de tu negocio: ventas,
			pedidos, inventario, etc. Dependiendo de cómo lo tengas configurado, podrás descargar archivos
			o ver resúmenes en pantalla para análisis mensuales o anuales.
		</p>
	</div>

	<!-- 10. IMPORTAR -->
	<div class="rounded-lg bg-white p-6 shadow">
		<h2 class="mb-3 text-lg font-semibold text-gray-800">10. Importar datos</h2>
		<p class="mb-2 text-sm leading-relaxed text-gray-700">
			La sección de importar sirve para subir muchos datos a la vez (por ejemplo, un listado grande
			de mangas o tomos) usando archivos preparados, como CSV o Excel.
		</p>
		<p class="text-sm leading-relaxed text-gray-700">
			Es útil cuando comienzas con la tienda y quieres cargar todo tu catálogo de una sola vez en
			lugar de ir agregando tomo por tomo.
		</p>
	</div>

	<!-- 11. MERCADOPAGO -->
	<div class="rounded-lg bg-white p-6 shadow">
		<h2 class="mb-3 text-lg font-semibold text-gray-800">
			11. ¿Cómo funciona el pago con MercadoPago?
		</h2>
		<p class="mb-2 text-sm leading-relaxed text-gray-700">
			No necesitas hacer nada manual para que los pagos funcionen, pero es importante que entiendas
			qué pasa “por detrás”:
		</p>

		<ul class="ml-6 list-decimal space-y-1 text-sm text-gray-700">
			<li>El cliente selecciona sus productos y decide pagar.</li>
			<li>La tienda se comunica con MercadoPago y crea un enlace de pago único.</li>
			<li>El cliente es enviado a la página de MercadoPago para completar el pago.</li>
			<li>Cuando el cliente paga, MercadoPago avisa automáticamente al sistema.</li>
			<li>El pedido se marca como pagado (approved) y se descuenta el stock.</li>
			<li>El cliente recibe un correo de confirmación con su compra.</li>
		</ul>

		<p class="mt-2 text-sm font-semibold text-red-600">
			Si por alguna razón MercadoPago no envía la confirmación, el pedido puede quedar en “pending”.
			En esos casos, conviene revisar directamente en tu cuenta de MercadoPago si el pago realmente
			se completó.
		</p>
	</div>

	<!-- 12. PROBLEMAS COMUNES -->
	<div class="rounded-lg bg-white p-6 shadow">
		<h2 class="mb-3 text-lg font-semibold text-gray-800">12. Problemas comunes y qué hacer</h2>
		<ul class="ml-6 list-disc space-y-2 text-sm text-gray-700">
			<li>
				<strong>Una imagen no se ve bien:</strong> revisa que el archivo sea JPG o PNG y vuelve a subirlo.
			</li>
			<li>
				<strong>El stock no coincide con lo que tengo físicamente:</strong> revisa cada tomo y actualiza
				el número.
			</li>
			<li>
				<strong>Un pedido aparece en “pending” por mucho tiempo:</strong> revisa en tu cuenta de MercadoPago
				si el pago existe. Si no existe, el cliente no terminó de pagar.
			</li>
			<li>
				<strong>No puedo eliminar un usuario:</strong> lo más probable es que tenga pedidos asociados
				y por seguridad el sistema no permite borrarlo.
			</li>
		</ul>
	</div>

	<!-- 13. GLOSARIO -->

	<div class="mb-10 rounded-lg bg-white p-6 shadow">
		<h2 class="mb-3 text-lg font-semibold text-gray-800">13. Glosario básico (para no técnicos)</h2>
		<ul class="ml-6 list-disc space-y-1 text-sm text-gray-700">
			<li><strong>Manga:</strong> la serie completa (por ejemplo, “Chainsaw Man”).</li>
			<li>
				<strong>Tomo:</strong> un volumen de esa serie (por ejemplo, “Chainsaw Man – Tomo 1”).
			</li>
			<li><strong>Stock:</strong> cuántas unidades tienes disponibles para vender.</li>
			<li><strong>Pedido / Orden:</strong> una compra hecha por un cliente.</li>
			<li>
				<strong>Webhook:</strong> mensaje automático que envía MercadoPago al sistema para avisar que
				un pago fue realizado.
			</li>
			<li>
				<strong>Pasarela de pago:</strong> servicio que procesa pagos con tarjeta (en este caso, MercadoPago).
			</li>
		</ul>
	</div>
</div>
