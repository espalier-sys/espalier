const configured = import.meta.env.PUBLIC_SITE_URL;

export const SITE = configured ? configured.replace(/\/$/, '') : 'https://espalier.systems';

export function absolute(path: string) {
	return new URL(path, SITE).href;
}
