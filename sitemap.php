<?php
/**
 * Live sitemap for smshahi.xyz: the main pages plus every published blog post,
 * read from the blog API so new posts appear without a rebuild.
 */

const SITE_URL = 'https://smshahi.xyz';
const API_BASE = 'https://pb.smshahi.xyz/api/v1';

function fetch_posts(): array
{
    $cacheFile = sys_get_temp_dir() . '/smshahi-sitemap.json';
    if (is_file($cacheFile) && time() - filemtime($cacheFile) < 600) {
        return json_decode((string) file_get_contents($cacheFile), true) ?: [];
    }
    $posts = [];
    for ($page = 1; $page <= 20; $page++) {
        $ch = curl_init(API_BASE . '/blogs?per_page=100&page=' . $page);
        curl_setopt_array($ch, [CURLOPT_RETURNTRANSFER => true, CURLOPT_TIMEOUT => 5, CURLOPT_HTTPHEADER => ['Accept: application/json']]);
        $json = json_decode((string) curl_exec($ch), true);
        $data = $json['data'] ?? null;
        if (!is_array($data)) break;
        foreach ($data['data'] ?? [] as $post) {
            $posts[] = ['slug' => $post['slug'], 'updated' => $post['updated_at'] ?? $post['published_at'] ?? null];
        }
        if (($data['meta']['current_page'] ?? 1) >= ($data['meta']['last_page'] ?? 1)) break;
    }
    @file_put_contents($cacheFile, json_encode($posts));
    return $posts;
}

$urls = [
    ['loc' => SITE_URL . '/', 'priority' => '1.0', 'changefreq' => 'monthly'],
    ['loc' => SITE_URL . '/apps', 'priority' => '0.8', 'changefreq' => 'monthly'],
    ['loc' => SITE_URL . '/blog', 'priority' => '0.9', 'changefreq' => 'weekly'],
];
foreach (fetch_posts() as $post) {
    $urls[] = [
        'loc' => SITE_URL . '/blog/' . rawurlencode($post['slug']),
        'lastmod' => $post['updated'] ? date('c', strtotime($post['updated'])) : null,
        'priority' => '0.7',
        'changefreq' => 'monthly',
    ];
}

header('Content-Type: application/xml; charset=utf-8');
header('Cache-Control: public, max-age=600');
echo '<?xml version="1.0" encoding="UTF-8"?>' . "\n";
echo '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' . "\n";
foreach ($urls as $u) {
    echo '  <url><loc>' . htmlspecialchars($u['loc'], ENT_XML1) . '</loc>';
    if (!empty($u['lastmod'])) echo '<lastmod>' . $u['lastmod'] . '</lastmod>';
    echo '<changefreq>' . $u['changefreq'] . '</changefreq><priority>' . $u['priority'] . '</priority></url>' . "\n";
}
echo '</urlset>' . "\n";
