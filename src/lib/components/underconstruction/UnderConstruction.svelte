<script lang="ts">
	import { onMount, onDestroy } from 'svelte';

	const tips = [
		'¡Prepárense para los problemas!',
		'¡Y más vale que teman!',
		'Para proteger al mundo de la devastación...',
		'Para unir a los pueblos dentro de nuestra nación...',
		'¡Jessie! ¡James!',
		'Meowth, ¡así es!',
		'Robar bugs es nuestro deber.',
		'La Operación Malvada está 73% completa...'
	];

	let currentTipIndex = 0;
	let showModal = false;
	let interval: ReturnType<typeof setInterval> | null = null;

	onMount(() => {
		interval = setInterval(() => (currentTipIndex = (currentTipIndex + 1) % tips.length), 4000);
	});

	onDestroy(() => {
		if (interval) clearInterval(interval);
	});

	const openModal = () => (showModal = true);
	const closeModal = () => (showModal = false);
</script>

<svelte:head>
	<title>Team Rocket HQ – Página interceptada</title>
</svelte:head>

<div class="page">
	<!-- ALARMAS -->
	<div class="alarm-strip top"></div>
	<div class="alarm-strip bottom"></div>

	<!-- FONDO -->
	<div class="bg-smoke"></div>

	<!-- CARD -->
	<div class="card">
		<!-- ROCKETBALL COMO BOTÓN -->
		<button class="rocketball-wrapper" on:click={openModal} aria-label="Abrir mensaje de Meowth">
			<div class="rocketball">
				<span class="r">R</span>
			</div>
		</button>

		<h1>
			<span class="accent">Team Rocket ha tomado control</span><br />
			Esta página está en construcción (y sabotaje)
		</h1>

		<p class="subtitle">
			Nuestra operación secreta está en progreso.<br />
			No informes nada al Profesor Oak.
		</p>

		<div class="status">
			<span class="dot"></span>
			<strong>Operación Malvada Activa</strong>
		</div>

		<div class="tip">
			<span class="label">Transmisión interceptada:</span>
			<span class="content">{tips[currentTipIndex]}</span>
		</div>

		<div class="actions">
			<button class="btn" on:click={() => location.reload()}> Reintentar Hackeo </button>
			<a class="link" href="/">⬅ Volver antes que nos atrapen</a>
		</div>

		<!-- SILUETAS (no-interactivas, OK) -->
		<div class="silhouettes">
			<div class="sil jessie"></div>
			<div class="sil james"></div>
			<div class="sil meowth"></div>
		</div>
	</div>

	<footer>Team Rocket despega a la velocidad de la luz</footer>

	{#if showModal}
		<!-- MODAL BACKDROP COMO BOTÓN -->
		<button class="modal-backdrop" on:click={closeModal} aria-label="Cerrar modal"></button>

		<div class="modal">
			<h2 class="modal-title">Mensaje de Meowth</h2>
			<p class="modal-text">
				“Escucha humano… esta página no está lista.<br />
				¡Pero cuando lo esté, será nuestro plan más malvado!”
			</p>
			<button class="modal-btn" on:click={closeModal}>Cerrar</button>
		</div>
	{/if}
</div>

<style>
	/* GLOBAL */
	:global(body) {
		margin: 0;
		background: #000;
		color: white;
		font-family: 'Segoe UI', sans-serif;
	}

	.page {
		min-height: calc(100vh - 80px);
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: flex-start;
		padding-top: 40px;
		gap: 30px;
		position: relative;
	}

	/* ALARMAS */
	.alarm-strip {
		height: 18px;
		width: 100%;
		position: fixed;
		left: 0;
		background: repeating-linear-gradient(45deg, #ff004c 0, #ff004c 20px, #111 20px, #111 40px);
		animation: alarm 0.45s linear infinite;
		z-index: 200;
	}
	.alarm-strip.top {
		top: 0;
	}
	.alarm-strip.bottom {
		bottom: 0;
	}

	@keyframes alarm {
		0% {
			background-position: 0;
		}
		100% {
			background-position: 40px;
		}
	}

	/* HUMO */
	.bg-smoke {
		position: fixed;
		inset: 0;
		background: radial-gradient(circle at 50% 30%, #44001b, #000 70%);
		z-index: -1;
		opacity: 0.75;
	}

	/* CARD */
	.card {
		background: rgba(20, 0, 25, 0.8);
		border: 2px solid rgba(255, 0, 120, 0.25);
		padding: 3rem 2.4rem;
		border-radius: 20px;
		width: 560px;
		max-width: 95%;
		text-align: center;
		box-shadow: 0 0 50px #ff008880;
		backdrop-filter: blur(10px);
		position: relative;
	}

	/* ROCKETBALL */
	.rocketball-wrapper {
		width: 100%;
		display: flex;
		justify-content: center;
		margin-bottom: 1.5rem;
		background: none;
		border: none;
		padding: 0;
		cursor: pointer;
	}

	.rocketball {
		width: 110px;
		height: 110px;
		border-radius: 50%;
		background: linear-gradient(to bottom, #000 50%, #a0005d 50%);
		border: 6px solid #ff0084;
		display: flex;
		justify-content: center;
		align-items: center;
		animation:
			float 2.2s ease-in-out infinite,
			spin 9s linear infinite;
	}

	.r {
		font-family: 'Arial Black';
		font-size: 3.6rem;
		color: #ff0088;
		text-shadow: 0 0 15px #ff00b1;
	}

	@keyframes float {
		0%,
		100% {
			transform: translateY(0);
		}
		50% {
			transform: translateY(-12px);
		}
	}

	@keyframes spin {
		0% {
			transform: rotate(0deg);
		}
		100% {
			transform: rotate(360deg);
		}
	}

	.accent {
		color: #ff0084;
		font-weight: bold;
		text-transform: uppercase;
		letter-spacing: 2px;
	}

	.subtitle {
		color: #f8bddd;
		margin-bottom: 1.8rem;
	}

	.status {
		padding: 0.6rem 1rem;
		border-radius: 999px;
		display: inline-flex;
		gap: 0.6rem;
		align-items: center;
		margin-bottom: 1.4rem;
		background: rgba(255, 0, 120, 0.1);
	}
	.dot {
		width: 12px;
		height: 12px;
		background: #ff0088;
		border-radius: 50%;
		box-shadow: 0 0 12px #ff00b1;
		animation: pulse 1.2s infinite ease-in-out;
	}

	@keyframes pulse {
		0%,
		100% {
			transform: scale(1);
		}
		50% {
			transform: scale(1.4);
		}
	}

	.tip {
		background: rgba(100, 0, 70, 0.5);
		border: 1px solid rgba(255, 0, 120, 0.3);
		padding: 1rem 1.3rem;
		border-radius: 15px;
		margin-bottom: 1.5rem;
		text-align: left;
	}

	.label {
		font-weight: bold;
		color: #ff5bb0;
	}
	.content {
		color: #ffddf3;
		display: block;
		margin-top: 0.3rem;
	}

	/* BOTONES */
	.actions {
		display: flex;
		flex-direction: column;
		gap: 0.7rem;
		align-items: center;
		margin-bottom: 1rem;
	}

	.btn {
		background: linear-gradient(135deg, #ff0084, #a8004a);
		border: none;
		padding: 0.7rem 1.4rem;
		border-radius: 999px;
		color: #fff;
		font-weight: bold;
		cursor: pointer;
		box-shadow: 0 0 20px #ff008866;
	}

	.link {
		color: #ff77c8;
		text-decoration: none;
	}

	/* SILUETAS */
	.silhouettes {
		display: flex;
		justify-content: center;
		gap: 2rem;
		margin-top: 2.2rem;
	}

	.sil {
		width: 70px;
		height: 110px;
		background-repeat: no-repeat;
		background-size: contain;
		filter: brightness(0.2) invert(1);
		opacity: 0.35;
	}

	footer {
		text-align: center;
		padding-bottom: 20px;
		font-size: 0.85rem;
		color: #ff99d9;
		text-shadow: 0 0 10px #ff00bb77;
	}

	/* MODAL */
	.modal-backdrop {
		position: fixed;
		inset: 0;
		background: rgba(0, 0, 0, 0.75);
		z-index: 1500;
		border: none;
		cursor: pointer;
	}

	.modal {
		position: fixed;
		top: 50%;
		left: 50%;
		transform: translate(-50%, -50%);
		background: #2e0020;
		border: 2px solid #ff0090;
		padding: 2rem;
		width: 380px;
		max-width: 90%;
		border-radius: 18px;
		box-shadow: 0 0 40px #ff009077;
		z-index: 1600;
		text-align: center;
	}

	.modal-title {
		color: #ff66c7;
		margin-bottom: 0.8rem;
	}

	.modal-text {
		color: #ffd1f0;
		margin-bottom: 1.4rem;
	}

	.modal-btn {
		background: #ff0088;
		padding: 0.6rem 1.4rem;
		border-radius: 999px;
		color: white;
		font-weight: bold;
		border: none;
		cursor: pointer;
	}
</style>
