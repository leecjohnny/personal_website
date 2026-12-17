import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERO_ASSET_PATTERN = /(?:^|\/)item-[^/]+\.(?:avif|gif|jpe?g|png|webp)(?:[?#].*)?$/i;
const PUBLIC_DIR = fileURLToPath(new URL('../../public/', import.meta.url));
const dimensionCache = new Map();

function readImageDimensions(source) {
  if (!source || !source.startsWith('/')) return undefined;
  const cleanPath = source.split(/[?#]/)[0];
  if (dimensionCache.has(cleanPath)) return dimensionCache.get(cleanPath);

  const filePath = join(PUBLIC_DIR, cleanPath.slice(1));
  if (!existsSync(filePath)) {
    dimensionCache.set(cleanPath, undefined);
    return undefined;
  }

  let dims;
  try {
    const buf = readFileSync(filePath);
    if (buf.length >= 24 && buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47) {
      dims = { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
    } else if (buf.length >= 10 && buf.toString('ascii', 0, 3) === 'GIF') {
      dims = { width: buf.readUInt16LE(6), height: buf.readUInt16LE(8) };
    } else if (buf.length >= 30 && buf.toString('ascii', 0, 4) === 'RIFF' && buf.toString('ascii', 8, 12) === 'WEBP') {
      const chunk = buf.toString('ascii', 12, 16);
      if (chunk === 'VP8X') {
        dims = { width: 1 + buf.readUIntLE(24, 3), height: 1 + buf.readUIntLE(27, 3) };
      } else if (chunk === 'VP8 ') {
        dims = { width: buf.readUInt16LE(26) & 0x3fff, height: buf.readUInt16LE(28) & 0x3fff };
      } else if (chunk === 'VP8L') {
        const bits = buf.readUInt32LE(21);
        dims = { width: (bits & 0x3fff) + 1, height: ((bits >> 14) & 0x3fff) + 1 };
      }
    } else if (buf.length >= 4 && buf[0] === 0xff && buf[1] === 0xd8) {
      let offset = 2;
      while (offset + 8 < buf.length) {
        if (buf[offset] !== 0xff) break;
        const marker = buf[offset + 1];
        if (marker === 0xd9 || marker === 0xda) break;
        const size = buf.readUInt16BE(offset + 2);
        if (
          (marker >= 0xc0 && marker <= 0xc3) ||
          (marker >= 0xc5 && marker <= 0xc7) ||
          (marker >= 0xc9 && marker <= 0xcb) ||
          (marker >= 0xcd && marker <= 0xcf)
        ) {
          dims = { width: buf.readUInt16BE(offset + 7), height: buf.readUInt16BE(offset + 5) };
          break;
        }
        offset += 2 + size;
      }
    }
  } catch {
    dims = undefined;
  }

  dimensionCache.set(cleanPath, dims);
  return dims;
}

function transformedSource(
  source,
  enabled,
  host,
  options = 'fit=scale-down,width=auto,quality=82,format=auto',
) {
  if (
    !enabled ||
    !source ||
    source.startsWith('data:') ||
    source.includes('/cdn-cgi/image/')
  ) {
    return source;
  }

  const normalized = source.startsWith('/') ? source.slice(1) : source;
  return host.replace(/\/$/, '') + '/cdn-cgi/image/' + options + '/' + normalized;
}

function imageAlt(file) {
  const title = file?.data?.astro?.frontmatter?.title;
  return title ? `Illustration from “${title}”` : 'Article illustration';
}

function addClass(node, className) {
  const current = node.properties?.className;
  const classes = Array.isArray(current)
    ? current
    : current
      ? String(current).split(/\s+/)
      : [];

  if (!classes.includes(className)) classes.push(className);
  node.properties.className = classes;
}

function imageChild(node) {
  if (node?.type !== 'element' || node.tagName !== 'a') return undefined;

  const meaningfulChildren = (node.children ?? []).filter(
    (child) => child.type !== 'text' || String(child.value ?? '').trim(),
  );

  if (
    meaningfulChildren.length === 1 &&
    meaningfulChildren[0].type === 'element' &&
    meaningfulChildren[0].tagName === 'img'
  ) {
    return meaningfulChildren[0];
  }
}

function imageLabel(image) {
  const alt = String(image.properties?.alt ?? '').trim();
  return alt ? `Open ${alt} at full size` : 'Open image at full size';
}

function imageLayout(file, state) {
  const isLeadImage = state.imageCount === 0;
  state.imageCount += 1;

  return isLeadImage ? file?.data?.astro?.frontmatter?.leadImageLayout : undefined;
}

function prepareImage(node, file, enabled, host, state) {
  node.properties ??= {};
  const source = String(node.properties.src ?? '');
  const isLeadImage = state.imageCount === 0;
  const layout = imageLayout(file, state);

  const dims = readImageDimensions(source);
  if (dims && !node.properties.width && !node.properties.height) {
    node.properties.width = dims.width;
    node.properties.height = dims.height;
  }

  if (layout === 'portrait') {
    addClass(node, 'article-image--portrait');
    node.properties.src = transformedSource(
      source,
      enabled,
      host,
      'fit=scale-down,width=auto,wmobile=480,wdesktop=960,quality=82,format=auto',
    );
  } else {
    node.properties.src = transformedSource(source, enabled, host);
  }

  if (!String(node.properties.alt ?? '').trim()) {
    node.properties.alt = imageAlt(file);
  }

  if (isLeadImage) {
    node.properties.loading = 'eager';
    node.properties.fetchPriority = 'high';
  } else {
    node.properties.loading ??= 'lazy';
  }
  node.properties.decoding ??= 'async';
}

function walk(node, file, enabled, host, state) {
  if (!node || typeof node !== 'object') return;

  if (node.type === 'element') {
    node.properties ??= {};
    const linkedImage = imageChild(node);

    if (linkedImage) {
      linkedImage.properties ??= {};
      const originalSource = String(linkedImage.properties.src ?? '');
      const linkedSource = String(node.properties.href ?? '');
      const isHero = HERO_ASSET_PATTERN.test(originalSource);

      prepareImage(linkedImage, file, enabled, host, state);

      if (isHero) {
        node.tagName = 'span';
        node.properties = { className: ['article-hero-image'] };
        addClass(linkedImage, 'article-hero-image__media');
      } else {
        const fullSource = /(?:\.(?:avif|gif|jpe?g|png|webp)(?:[?#].*)?$|\/image\/fetch\/)/i.test(
          linkedSource,
        )
          ? linkedSource
          : originalSource;

        node.tagName = 'button';
        node.properties = {
          type: 'button',
          className: ['article-image-button'],
          dataImageLightbox: '',
          dataImageSrc: transformedSource(
            fullSource,
            enabled,
            host,
            'fit=scale-down,width=2400,quality=90,format=auto',
          ),
          ariaLabel: imageLabel(linkedImage),
        };
      }

      return;
    }

    if (node.tagName === 'img') prepareImage(node, file, enabled, host, state);
  }

  for (const child of node.children ?? []) walk(child, file, enabled, host, state);
}

export default function rehypeCloudflareImages({ enabled = false, host = '' } = {}) {
  return (tree, file) => walk(tree, file, enabled, host, { imageCount: 0 });
}
