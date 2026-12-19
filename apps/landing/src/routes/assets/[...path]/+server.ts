import { error } from '@sveltejs/kit';

export async function GET({ params, platform }) {
	const key = params.path;
	if (!key || key.split('/').some((part) => !part || part === '.' || part === '..')) {
		error(404);
	}

	const bucket = platform?.env?.RELEASES;
	if (!bucket) error(503, 'Asset storage is unavailable');

	const object = await bucket.get(key);
	if (!object) error(404);

	const headers = new Headers();
	object.writeHttpMetadata(headers);
	headers.set('etag', object.httpEtag);
	headers.set('x-content-type-options', 'nosniff');
	if (!headers.has('cache-control')) {
		const cacheControl = key.startsWith('registry/')
			? 'public, max-age=300, stale-while-revalidate=86400'
			: 'public, max-age=60, stale-while-revalidate=3600';
		headers.set('cache-control', cacheControl);
	}

	return new Response(object.body, { headers });
}
