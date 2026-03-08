<script lang="ts">
  let formData = {
    name: '',
    email: '',
    message: ''
  };
  let submitted = false;

  function handleSubmit() {
    submitted = true;
    setTimeout(() => {
      submitted = false;
      formData = { name: '', email: '', message: '' };
    }, 3000);
  }
</script>

<div class="min-h-screen bg-gray-50 py-8">
  <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
    <div class="bg-white rounded-lg shadow-md overflow-hidden">
      <div class="p-6 border-b">
        <h1 class="text-2xl font-bold text-gray-900">Contáctanos</h1>
        <p class="text-gray-600 mt-2">
          ¿Tienes preguntas sobre nuestros mangas? ¡Estamos aquí para ayudarte!
        </p>
      </div>

      <div class="p-6">
        {#if submitted}
          <div class="bg-green-50 border border-green-200 rounded-lg p-6 text-center">
            <h3 class="text-lg font-semibold text-green-800 mb-2">¡Mensaje enviado!</h3>
            <p class="text-green-700">Te contactaremos pronto.</p>
          </div>
        {:else}
          <form on:submit|preventDefault={handleSubmit} class="space-y-6">
            <div>
              <label for="name" class="block text-sm font-medium text-gray-700 mb-1">
                Nombre completo
              </label>
              <input
                bind:value={formData.name}
                type="text"
                id="name"
                required
                class="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
                placeholder="Tu nombre"
              />
            </div>

            <div>
              <label for="email" class="block text-sm font-medium text-gray-700 mb-1">
                Correo electrónico
              </label>
              <input
                bind:value={formData.email}
                type="email"
                id="email"
                required
                class="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
                placeholder="tu@email.com"
              />
            </div>

            <div>
              <label for="message" class="block text-sm font-medium text-gray-700 mb-1">
                Mensaje
              </label>
              <textarea
                bind:value={formData.message}
                id="message"
                rows={6}
                required
                class="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
                placeholder="¿En qué podemos ayudarte?"
              ></textarea>
            </div>

            <button
              type="submit"
              class="w-full bg-red-600 text-white py-3 px-4 rounded-lg hover:bg-red-700 transition-colors font-semibold"
            >
              Enviar mensaje
            </button>
          </form>

          <div class="mt-8 pt-8 border-t border-gray-200">
            <h3 class="text-lg font-semibold text-gray-900 mb-4">Información de contacto</h3>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div class="flex items-center space-x-3">
                <div class="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                </div>
                <div>
                  <p class="text-sm text-gray-600">Email</p>
                  <p class="font-semibold">contacto@manganostore.com</p>
                </div>
              </div>
              <div class="flex items-center space-x-3">
                <div class="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                </div>
                <div>
                  <p class="text-sm text-gray-600">Teléfono</p>
                  <p class="font-semibold">+56 9 1234 5678</p>
                </div>
              </div>
              <div class="flex items-center space-x-3">
                <div class="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                </div>
                <div>
                  <p class="text-sm text-gray-600">Horario</p>
                  <p class="font-semibold">Lun-Vie: 9:00 - 18:00</p>
                </div>
              </div>
              <div class="flex items-center space-x-3">
                <div class="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                </div>
                <div>
                  <p class="text-sm text-gray-600">Ubicación</p>
                  <p class="font-semibold">Santiago, Chile</p>
                </div>
              </div>
            </div>
          </div>
        {/if}
      </div>
    </div>
  </div>
</div>