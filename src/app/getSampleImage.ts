import Flickr from 'flickr-sdk';
const FLICKR_API_KEY = '306bf363cfbce3604dbbf827bd5f7398';
const flickr = new Flickr(FLICKR_API_KEY);

export async function getSampleImage(maxWidth: number) {
	const {
		body: {
			photoset: { count_photos },
		},
	} = await flickr.photosets.getInfo({
		photoset_id: '72157641858423503',
		user_id: '12403504@N02',
	});
	const {
		body: {
			photoset: {
				photo: [{ id }],
			},
		},
	} = await flickr.photosets.getPhotos({
		photoset_id: '72157641858423503',
		user_id: '12403504@N02',
		per_page: 1,
		page: Math.floor(Math.random() * count_photos),
		media: 'photos',
	});
	const { body } = await flickr.photos.getSizes({ photo_id: id });
	return { urlPreview: `https://flickr.com/photos/britishlibrary/${id}`, urlSrc: body.sizes.size.filter((i, idx) => idx === 0 || i.width < maxWidth).pop().source };
}
