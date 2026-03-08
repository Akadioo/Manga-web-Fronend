export interface Product {
	id: string;
	title: string;
	author: string;
	price: number;
	originalPrice?: number;
	image: string;
	category: string;
	editorial: string;
	description: string;
	stock: number;
	badges?: string[];
	rating?: number;
	reviewCount?: number;
}

export interface User {
	id?: string;
	name: string;
	surname: string;
	email: string;
	phone?: string | null;
	verified?: boolean;
	userAuthToken?: string;
	type?: 'ADMIN' | 'USER' | string;
}

export interface CartItem {
	product: Product;
	quantity: number;
}
