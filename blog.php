<?php
/**
 * Server-side SEO for blog URLs on the Apache host (smshahi.xyz).
 *
 * Crawlers and link-preview bots don't run the Flutter app, so for
 * /blog/{slug} this injects the post's title, description, canonical URL,
 * Open Graph / Twitter tags, JSON-LD and the article text into index.html.
 * Browsers still get the normal Flutter app, which takes over the page.
 * Static hosts (GitHub Pages, Firebase) ignore this file.
 */

const SITE_URL = 'https://smshahi.xyz';
const SITE_NAME = 'S.M. SHAHi | Flutter Developer';
const API_BASE = 'https://pb.smshahi.xyz/api/v1';
const AUTHOR_NAME = 'S. M. Kamal Hussain Shahi';
const DEFAULT_IMAGE = 'https://smshahi.xyz/icons/Icon-512.png';
const CACHE_SECONDS = 300;

function fetch_json(string $path): ?array
{
    $cacheFile = sys_get_temp_dir() . '/smshahi-blog-' . md5($path) . '.json';
    if (is_file($cacheFile) && time() - filemtime($cacheFile) < CACHE_SECONDS) {
        $cached = json_decode((string) file_get_contents($cacheFile), true);
        return is_array($cached) ? $cached : null;
    }

    $ch = curl_init(API_BASE . $path);
    curl_setopt_array($ch, [
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_TIMEOUT => 4,
        CURLOPT_HTTPHEADER => ['Accept: application/json', 'X-Prerender: 1'],
    ]);
    $body = curl_exec($ch);
    $status = (int) curl_getinfo($ch, CURLINFO_HTTP_CODE);

    if ($body === false || $status >= 500) {
        return null;
    }
    $json = json_decode($body, true);
    $result = is_array($json) ? ['status' => $status, 'body' => $json] : null;
    if ($result !== null) {
        @file_put_contents($cacheFile, json_encode($result));
    }
    return $result;
}

function e(?string $value): string
{
    return htmlspecialchars((string) $value, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
}

function truncate(string $text, int $length): string
{
    $text = trim(preg_replace('/\s+/u', ' ', $text));
    if (mb_strlen($text) <= $length) {
        return $text;
    }
    return rtrim(mb_substr($text, 0, $length - 1)) . '…';
}

/** Renders AppFlowy inline delta ops to HTML. */
function render_delta($delta): string
{
    if (!is_array($delta)) {
        return '';
    }
    $html = '';
    foreach ($delta as $op) {
        if (!is_array($op) || !is_string($op['insert'] ?? null)) {
            continue;
        }
        $text = nl2br(e($op['insert']), false);
        $attrs = is_array($op['attributes'] ?? null) ? $op['attributes'] : [];
        if (!empty($attrs['code'])) $text = "<code>$text</code>";
        if (!empty($attrs['bold'])) $text = "<strong>$text</strong>";
        if (!empty($attrs['italic'])) $text = "<em>$text</em>";
        if (!empty($attrs['underline'])) $text = "<u>$text</u>";
        if (!empty($attrs['strikethrough'])) $text = "<s>$text</s>";
        if (!empty($attrs['href']) && preg_match('#^https?://#i', $attrs['href'])) {
            $text = '<a href="' . e($attrs['href']) . '" rel="noopener">' . $text . '</a>';
        }
        $html .= $text;
    }
    return $html;
}

/** Renders AppFlowy blocks to semantic HTML, grouping consecutive list items. */
function render_blocks(array $blocks): string
{
    $html = '';
    $openList = null;
    foreach ($blocks as $block) {
        if (!is_array($block)) continue;
        $type = $block['type'] ?? 'paragraph';
        $data = is_array($block['data'] ?? null) ? $block['data'] : [];
        $children = is_array($block['children'] ?? null) ? render_blocks($block['children']) : '';
        $listTag = ['bulleted_list' => 'ul', 'numbered_list' => 'ol', 'todo_list' => 'ul'][$type] ?? null;

        if ($openList !== null && $openList !== $listTag) {
            $html .= "</$openList>";
            $openList = null;
        }
        if ($listTag !== null) {
            if ($openList === null) {
                $html .= "<$listTag>";
                $openList = $listTag;
            }
            $prefix = $type === 'todo_list' ? (!empty($data['checked']) ? '☑ ' : '☐ ') : '';
            $html .= '<li>' . $prefix . render_delta($data['delta'] ?? []) . $children . '</li>';
            continue;
        }

        switch ($type) {
            case 'heading':
                $level = max(2, min(6, (int) ($data['level'] ?? 2))); // the post title is the page's only h1
                $html .= "<h$level>" . render_delta($data['delta'] ?? []) . "</h$level>";
                break;
            case 'quote':
                $html .= '<blockquote>' . render_delta($data['delta'] ?? []) . '</blockquote>';
                break;
            case 'code':
                $code = '';
                foreach (($data['delta'] ?? []) as $op) $code .= is_string($op['insert'] ?? null) ? $op['insert'] : '';
                $html .= '<pre><code>' . e($code) . '</code></pre>';
                break;
            case 'image':
                $url = $data['url'] ?? '';
                if (is_string($url) && preg_match('#^https?://#i', $url)) {
                    $html .= '<figure><img src="' . e($url) . '" alt="" loading="lazy"></figure>';
                }
                break;
            case 'divider':
                $html .= '<hr>';
                break;
            default:
                $inner = render_delta($data['delta'] ?? []);
                if ($inner !== '') $html .= "<p>$inner</p>";
        }
        $html .= $children;
    }
    if ($openList !== null) $html .= "</$openList>";
    return $html;
}

/** Replaces a <meta>/<link> tag (which may span lines) or appends it to <head>. */
function set_tag(string $html, string $pattern, string $tag): string
{
    $count = 0;
    $html = preg_replace($pattern, $tag, $html, 1, $count);
    return $count > 0 ? $html : str_replace('</head>', "    $tag\n</head>", $html);
}

function set_meta(string $html, string $attr, string $key, string $value): string
{
    $q = preg_quote($key, '#');
    return set_tag($html, "#<meta\\s+$attr=\"$q\"[^>]*>#s", "<meta $attr=\"$key\" content=\"" . e($value) . '">');
}

function render_page(array $seo, string $bodyHtml, array $jsonLd, int $status): void
{
    $html = (string) file_get_contents(__DIR__ . '/index.html');

    $html = preg_replace('#<title>.*?</title>#s', '<title>' . e($seo['title']) . '</title>', $html, 1);
    $html = set_meta($html, 'name', 'description', $seo['description']);
    $html = set_meta($html, 'name', 'robots', $seo['robots'] ?? 'index, follow, max-image-preview:large');
    $html = set_tag($html, '#<link\s+rel="canonical"[^>]*>#s', '<link rel="canonical" href="' . e($seo['url']) . '">');
    $html = set_meta($html, 'property', 'og:title', $seo['title']);
    $html = set_meta($html, 'property', 'og:description', $seo['description']);
    $html = set_meta($html, 'property', 'og:type', $seo['type'] ?? 'website');
    $html = set_meta($html, 'property', 'og:url', $seo['url']);
    $html = set_meta($html, 'property', 'og:image', $seo['image']);
    $html = preg_replace('#\s*<meta\s+property="og:image:(width|height)"[^>]*>#s', '', $html);
    $html = set_meta($html, 'name', 'twitter:title', $seo['title']);
    $html = set_meta($html, 'name', 'twitter:description', $seo['description']);
    $html = set_meta($html, 'name', 'twitter:image', $seo['image']);
    foreach ($seo['extra_meta'] ?? [] as [$attr, $key, $value]) {
        $html = str_replace('</head>', '    <meta ' . $attr . '="' . e($key) . '" content="' . e($value) . "\">\n</head>", $html);
    }

    // Replace the homepage's JSON-LD with page-specific structured data.
    $ld = '<script type="application/ld+json">' . json_encode($jsonLd, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE) . '</script>';
    $html = preg_replace('#<script type="application/ld\+json">.*?</script>#s', '', $html);
    $html = str_replace('</head>', "    $ld\n</head>", $html);

    // Readable content for crawlers; visually hidden, Flutter draws the real page.
    $content = '<div id="seo-content" style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:normal">' . $bodyHtml . '</div>';
    $html = preg_replace('#<body([^>]*)>#', '<body$1>' . "\n" . $content, $html, 1);

    http_response_code($status);
    header('Content-Type: text/html; charset=utf-8');
    header('Cache-Control: public, max-age=300');
    echo $html;
}

$slug = isset($_GET['slug']) ? strtolower(trim((string) $_GET['slug'], '/')) : '';

// /blog: the article index.
if ($slug === '') {
    $list = fetch_json('/blogs?per_page=50');
    $posts = $list['body']['data']['data'] ?? [];
    $items = '';
    $itemList = [];
    foreach ($posts as $i => $post) {
        $url = SITE_URL . '/blog/' . rawurlencode($post['slug']);
        $summary = $post['subtitle'] ?: $post['excerpt'];
        $items .= '<li><a href="' . e($url) . '">' . e($post['title']) . '</a> ' . e($summary) . '</li>';
        $itemList[] = ['@type' => 'ListItem', 'position' => $i + 1, 'url' => $url, 'name' => $post['title']];
    }
    render_page(
        [
            'title' => 'Blog | ' . SITE_NAME,
            'description' => 'Articles by S. M. Kamal Hussain Shahi on Flutter, mobile app development and the apps he builds.',
            'url' => SITE_URL . '/blog',
            'image' => DEFAULT_IMAGE,
        ],
        '<h1>The Blog</h1><ul>' . $items . '</ul>',
        [
            '@context' => 'https://schema.org',
            '@type' => 'Blog',
            'name' => 'The Blog | S.M. SHAHi',
            'url' => SITE_URL . '/blog',
            'author' => ['@type' => 'Person', 'name' => AUTHOR_NAME, 'url' => SITE_URL],
            'blogPost' => array_map(fn ($p) => ['@type' => 'BlogPosting', 'headline' => $p['title'], 'url' => SITE_URL . '/blog/' . $p['slug']], $posts),
            'mainEntity' => ['@type' => 'ItemList', 'itemListElement' => $itemList],
        ],
        200
    );
    exit;
}

// /blog/{slug}: a single post.
$result = preg_match('/^[a-z0-9]+(?:-[a-z0-9]+)*$/', $slug) ? fetch_json('/blogs/' . $slug) : null;
$post = ($result['status'] ?? 0) === 200 ? ($result['body']['data'] ?? null) : null;

if (!is_array($post)) {
    render_page(
        [
            'title' => 'Article not found | ' . SITE_NAME,
            'description' => 'This article does not exist or was removed.',
            'url' => SITE_URL . '/blog',
            'image' => DEFAULT_IMAGE,
            'robots' => 'noindex, follow',
        ],
        '<h1>Article not found</h1>',
        ['@context' => 'https://schema.org', '@type' => 'WebPage', 'name' => 'Article not found'],
        $result === null ? 503 : 404
    );
    exit;
}

$url = SITE_URL . '/blog/' . $post['slug'];
$title = $post['seo_title'] ?: $post['title'];
$description = truncate((string) ($post['seo_description'] ?: $post['subtitle'] ?: $post['excerpt'] ?: $post['title']), 160);
$image = $post['cover_image'] ?: DEFAULT_IMAGE;
$blocks = $post['content']['document']['children'] ?? $post['content']['root']['children'] ?? [];
$tags = array_map(fn ($t) => $t['name'], $post['tags'] ?? []);
$category = $post['category']['name'] ?? null;
$published = $post['published_at'] ?? $post['created_at'] ?? null;
$modified = $post['updated_at'] ?? $published;

$extraMeta = [['property', 'article:author', AUTHOR_NAME]];
if ($published) $extraMeta[] = ['property', 'article:published_time', $published];
if ($modified) $extraMeta[] = ['property', 'article:modified_time', $modified];
if ($category) $extraMeta[] = ['property', 'article:section', $category];
foreach ($tags as $tag) $extraMeta[] = ['property', 'article:tag', $tag];

$body = '<article><header><h1>' . e($post['title']) . '</h1>'
    . ($post['subtitle'] ? '<p>' . e($post['subtitle']) . '</p>' : '')
    . '<p>By ' . e(AUTHOR_NAME) . ($published ? ' · <time datetime="' . e($published) . '">' . e(date('F j, Y', strtotime($published))) . '</time>' : '')
    . ' · ' . (int) ($post['reading_time'] ?? 1) . ' min read</p></header>'
    . ($post['cover_image'] ? '<figure><img src="' . e($post['cover_image']) . '" alt="' . e($post['title']) . '"></figure>' : '')
    . render_blocks($blocks)
    . '</article><nav><a href="' . SITE_URL . '/blog">More articles</a></nav>';

$wordCount = str_word_count(strip_tags(render_blocks($blocks)));

render_page(
    [
        'title' => $title . ' | S.M. SHAHi',
        'description' => $description,
        'url' => $url,
        'image' => $image,
        'type' => 'article',
        'extra_meta' => $extraMeta,
    ],
    $body,
    [
        '@context' => 'https://schema.org',
        '@graph' => [
            array_filter([
                '@type' => 'BlogPosting',
                'headline' => truncate($post['title'], 110),
                'alternativeHeadline' => $post['subtitle'] ?: null,
                'description' => $description,
                'image' => [$image],
                'datePublished' => $published,
                'dateModified' => $modified,
                'author' => ['@type' => 'Person', 'name' => AUTHOR_NAME, 'url' => SITE_URL],
                'publisher' => ['@type' => 'Person', 'name' => AUTHOR_NAME, 'url' => SITE_URL],
                'mainEntityOfPage' => ['@type' => 'WebPage', '@id' => $url],
                'url' => $url,
                'articleSection' => $category,
                'keywords' => $tags ? implode(', ', $tags) : null,
                'wordCount' => $wordCount,
                'timeRequired' => 'PT' . (int) ($post['reading_time'] ?? 1) . 'M',
                'inLanguage' => 'en',
            ], fn ($v) => $v !== null),
            [
                '@type' => 'BreadcrumbList',
                'itemListElement' => [
                    ['@type' => 'ListItem', 'position' => 1, 'name' => 'Home', 'item' => SITE_URL . '/'],
                    ['@type' => 'ListItem', 'position' => 2, 'name' => 'Blog', 'item' => SITE_URL . '/blog'],
                    ['@type' => 'ListItem', 'position' => 3, 'name' => $post['title'], 'item' => $url],
                ],
            ],
        ],
    ],
    200
);
