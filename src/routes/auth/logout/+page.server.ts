import { redirect } from '@sveltejs/kit';

export const actions = {
	default: async () => {
		return redirect(302, '/users/login');
	}
};
