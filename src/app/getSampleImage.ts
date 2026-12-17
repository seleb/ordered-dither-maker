export async function getSampleImage(maxWidth: number) {
	const response = await fetch(`https://seans.site/stuff/ordered-dither-maker-sample/?w=${maxWidth}`);
	if (!response.ok) throw new Error(await response.text());
	const data = (await response.json()) as {
		id: string;
		alt: string;
		author: string;
		urlAuthor: string;
		urlSrc: string;
		urlPreview: string;
		urlSite: string;
	};
	data.urlSite = `${data.urlAuthor.split('@')[0]}?${data.urlAuthor.split('?').pop()}`;
	return data;
}

/** https://help.unsplash.com/en/articles/2511258-guideline-triggering-a-download */
export async function triggerDownload(id: string) {
	await fetch(`https://seans.site/stuff/ordered-dither-maker-sample/?d=${id}`);
}
