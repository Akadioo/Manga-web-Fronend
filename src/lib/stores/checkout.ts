import { writable } from 'svelte/store';

export const selectedAddressId = writable<string | null>(null);

export const newAddressDraft = writable<any>(null);

export const checkoutStep = writable<1 | 2 | 3>(1);

export const pendingOrder = writable<any>(null);
