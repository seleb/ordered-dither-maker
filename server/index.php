<?php

require __DIR__ . '/vendor/autoload.php';

header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header('Content-Type: application/json; charset=utf-8');

$dotenv = Dotenv\Dotenv::createImmutable(__DIR__);
$dotenv->load();


try {
	Unsplash\HttpClient::init([
		'applicationId' => $_ENV['UNSPLASH_ACCESS_KEY'],
		'secret' => $_ENV['UNSPLASH_SECRET_KEY'],
		// 'callbackUrl' => 'https://your-application.com/oauth/callback',
		'utmSource' => 'ordered-dither-maker',
	]);

	if (isset($_GET['d'])) {
		$photo = Unsplash\Photo::find($_GET['d']);
		$url = $photo->download();
		echo json_encode(['url' => $url]);
	} else {
		$photo = Unsplash\Photo::random([
			'query' => 'nature animals',
			'w' => $_GET['w'],
		]);

		$response = [
			'id' => $photo->id,
			'alt' => $photo->alt_description,
			'author' => $photo->user['name'],
			'urlAuthor' => $photo->user['links']['html'],
			'urlSrc' => $photo->urls['raw'],
			'urlPreview' => $photo->links['html'],
		];
		echo json_encode($response);
	}
} catch (\Unsplash\Exception $err) {
	if ($err->getCode() === 404) {
		http_response_code($err->getCode());
		echo json_encode(['message' => 'not found']);
		die();
	}
	if ($err->getCode() === 429) {
		http_response_code($err->getCode());
		echo json_encode(['message' => 'rate limited']);
		die();
	}
	throw $err;
}
