interface EspalierR2Object {
	readonly body: ReadableStream;
	readonly httpEtag: string;
	writeHttpMetadata(headers: Headers): void;
}

interface EspalierR2Bucket {
	get(key: string): Promise<EspalierR2Object | null>;
}

declare global {
	namespace App {
		interface Platform {
			env: {
				RELEASES: EspalierR2Bucket;
			};
		}
	}
}

export {};
