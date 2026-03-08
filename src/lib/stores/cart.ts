import { writable, derived } from 'svelte/store';
import type { Product } from '$lib/types';

export interface CartItem {
	product: Product;
	quantity: number;
}

interface CartState {
	items: CartItem[];
}

function createCart() {
	const { subscribe, update, set } = writable<CartState>({
		items: []
	});

	return {
		subscribe,
		addItem: (product: Product, quantity: number = 1) => {
			update((state) => {
				const existingItemIndex = state.items.findIndex((item) => item.product.id === product.id);

				if (existingItemIndex !== -1) {
					const newQuantity = state.items[existingItemIndex].quantity + quantity;
					state.items[existingItemIndex].quantity = Math.min(newQuantity, product.stock);
				} else {
					state.items.push({ product, quantity: Math.min(quantity, product.stock) });
				}

				return { ...state };
			});
		},
		removeItem: (productId: string) => {
			update((state) => ({
				...state,
				items: state.items.filter((item) => item.product.id !== productId)
			}));
		},
		updateQuantity: (productId: string, quantity: number) => {
			update((state) => {
				const itemIndex = state.items.findIndex((item) => item.product.id === productId);
				if (itemIndex !== -1) {
					const maxStock = state.items[itemIndex].product.stock;
					if (quantity <= 0) {
						state.items.splice(itemIndex, 1);
					} else {
						state.items[itemIndex].quantity = Math.min(quantity, maxStock);
					}
				}
				return { ...state };
			});
		},
		clear: () => {
			set({ items: [] });
		}
	};
}

export const cart = createCart();


export const cartCount = derived(cart, ($cart) =>
	$cart.items.reduce((count, item) => count + item.quantity, 0)
);


export const cartTotal = derived(cart, ($cart) =>
	$cart.items.reduce((total, item) => total + item.product.price * item.quantity, 0)
);
