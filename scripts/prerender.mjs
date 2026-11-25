import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const rootDir = process.cwd();
const distDir = path.join(rootDir, 'dist');
const ssrDir = path.join(rootDir, '.prerender-tmp');
const ssrEntryPath = pathToFileURL(path.join(ssrDir, 'entry-prerender.js')).href;

function extractHoistedHeadTags(rawHtml) {
  const headTags = [];
  let bodyHtml = rawHtml;

  const tagRegex =
    /<(?:title\b[^>]*>[\s\S]*?<\/title>|(?:meta|link)\b[^>]*\/?>|script\b[^>]*type="application\/ld\+json"[^>]*>[\s\S]*?<\/script>)/gi;

  bodyHtml = bodyHtml.replace(tagRegex, (match) => {
    if (!match.includes('as="image"')) {
      headTags.push(match);
    }
    return '';
  });

  // Deduplicate single-value head tags (last emitted child route tag wins)
  const deduped = [];
  const keyed = new Map();

  for (const tag of headTags) {
    if (/^<title\b/i.test(tag)) {
      keyed.set('title', tag);
    } else if (/name="description"/i.test(tag)) {
      keyed.set('description', tag);
    } else if (/name="robots"/i.test(tag)) {
      keyed.set('robots', tag);
    } else if (/rel="canonical"/i.test(tag)) {
      keyed.set('canonical', tag);
    } else {
      deduped.push(tag);
    }
  }

  if (!keyed.has('robots')) {
    keyed.set(
      'robots',
      '<meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />'
    );
  }

  const orderedSeo = [
    keyed.get('title'),
    keyed.get('description'),
    keyed.get('robots'),
    keyed.get('canonical'),
    ...deduped,
  ].filter(Boolean);

  return { headTags: orderedSeo, bodyHtml };
}

async function main() {
  const templatePath = path.join(distDir, 'index.html');
  const templateHtml = fs.readFileSync(templatePath, 'utf-8');

  const { PRERENDER_ROUTES, renderRoute } = await import(ssrEntryPath);

  for (const route of PRERENDER_ROUTES) {
    const rendered = renderRoute(route);
    if (!rendered.html || !rendered.html.trim()) {
      throw new Error(`Prerender produced empty HTML for route: ${route}`);
    }

    const { headTags, bodyHtml } = extractHoistedHeadTags(rendered.html);
    const contextTags = [rendered.title, rendered.meta, rendered.link, rendered.script].filter(Boolean);
    const seoBlock = [...contextTags, ...headTags].join('\n    ');

    let outHtml = templateHtml;

    if (seoBlock) {
      outHtml = outHtml.replace(
        /<!--PRERENDER_SEO_START-->[\s\S]*?<!--PRERENDER_SEO_END-->/,
        `<!--PRERENDER_SEO_START-->\n    ${seoBlock}\n    <!--PRERENDER_SEO_END-->`
      );
    }

    outHtml = outHtml.replace(
      /<!--PRERENDER_BODY_START-->[\s\S]*?<!--PRERENDER_BODY_END-->/,
      `<!--PRERENDER_BODY_START-->${bodyHtml}<!--PRERENDER_BODY_END-->`
    );

    const targetPath =
      route === '/'
        ? path.join(distDir, 'index.html')
        : path.join(distDir, route.replace(/^\/+/, ''), 'index.html');

    fs.mkdirSync(path.dirname(targetPath), { recursive: true });
    fs.writeFileSync(targetPath, outHtml, 'utf-8');
    console.log(
      `Prerendered ${route} -> ${path.relative(rootDir, targetPath)} (${Math.round(outHtml.length / 1024)} KB, headTags=${headTags.length})`
    );
  }
}

try {
  await main();
} finally {
  fs.rmSync(ssrDir, { recursive: true, force: true });
}
