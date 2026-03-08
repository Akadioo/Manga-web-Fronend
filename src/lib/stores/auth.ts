import { writable } from 'svelte/store';
import type { User } from '$lib/types';
import { getUserFromToken } from '$lib/services/auth';

type AuthState = {
	user: User | null;
	sessionToken: string | null;
};

function createAuthStore() {
	const initialUser =
		typeof window !== 'undefined' && localStorage.getItem('user')
			? JSON.parse(localStorage.getItem('user') as string)
			: null;

	const initialToken =
		typeof window !== 'undefined' && localStorage.getItem('sessionToken')
			? localStorage.getItem('sessionToken')
			: null;

	const { subscribe, set, update } = writable<AuthState>({
		user: initialUser,
		sessionToken: initialToken
	});

	async function setAuthUser(user: User | null, token?: string) {
		if (!user) {
			clearSession();
			return;
		}

		const safeUser = {
			id: user.id,
			name: user.name,
			surname: user.surname,
			email: user.email,
			phone: user.phone,
			type: user.type
		};

		if (typeof window !== 'undefined') {
			localStorage.setItem('user', JSON.stringify(safeUser));
			if (token) localStorage.setItem('sessionToken', token);
		}

		set({ user: safeUser as User, sessionToken: token ?? null });
	}

	function clearSession() {
		if (typeof window !== 'undefined') {
			localStorage.removeItem('user');
			localStorage.removeItem('sessionToken');
		}
		set({ user: null, sessionToken: null });
	}

	async function initFromStorage() {
		if (typeof window === 'undefined') return;

		const storedUser = localStorage.getItem('user');
		const token = localStorage.getItem('sessionToken');

		if (storedUser && token) {
			try {
				set({
					user: JSON.parse(storedUser),
					sessionToken: token
				});
				await refreshUserFromServer();
				return;
			} catch {
				clearSession();
			}
		}

		if (token && !storedUser) {
			try {
				const user = await getUserFromToken(token);
				await setAuthUser(user, token);
				await refreshUserFromServer();
			} catch {
				clearSession();
			}
		}
	}

	async function refreshUserFromServer() {
		if (typeof window === 'undefined') return;

		const token = localStorage.getItem('sessionToken');
		if (!token) return;

		try {
			const res = await fetch(
				`${import.meta.env.VITE_PUBLIC_API_URL}/users/fields?fields=id,email,type,name,surname,phone`,
				{
					headers: {
						Authorization: `Bearer ${token}`
					}
				}
			);

			if (res.ok) {
				const data = await res.json();
				const safeUser = {
					id: data.id,
					name: data.name,
					surname: data.surname,
					email: data.email,
					phone: data.phone,
					type: data.type
				};

				set({ user: safeUser as User, sessionToken: token });
				localStorage.setItem('user', JSON.stringify(safeUser));
			} else if (res.status === 401 || res.status === 403) {
				clearSession();
			}
		} catch (err) {
			console.error(' Error al refrescar usuario:', err);
		}
	}

	async function updateUserLocally(updatedUser: Partial<User>) {
		update((state) => {
			if (!state.user) return state;
			const merged = { ...state.user, ...updatedUser };
			localStorage.setItem('user', JSON.stringify(merged));
			return { ...state, user: merged as User };
		});
	}

	return {
		subscribe,
		setAuthUser,
		clearSession,
		initFromStorage,
		refreshUserFromServer,
		updateUserLocally,
		update
	};
}

export const auth = createAuthStore();
export const {
	setAuthUser,
	clearSession,
	initFromStorage,
	refreshUserFromServer,
	updateUserLocally
} = auth;
