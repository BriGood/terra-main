// A Shopify product disclosure: an entry picked in the product's Disclosures field.
export type Disclosure = { title: string; content: string | null; symbol: string | null };

// One expansion box. The title and summary stay visible while it's closed, so the
// hazards themselves are never behind a click.
export type Notice = { title: string; summary: string | null; symbol: string | null; html: string };

// GraphQL for the Disclosures field, shared by the product page and the feed.
export const DISCLOSURES_QUERY = `
  disclosures: metafield(namespace: "shopify", key: "disclosure") {
    references(first: 10) {
      nodes {
        ... on Metaobject {
          title: field(key: "title") { value }
          content: field(key: "content") { value }
          symbol: field(key: "symbol") {
            reference { ... on MediaImage { image { url } } }
          }
        }
      }
    }
  }
`;

export type RawDisclosures = {
  references: {
    nodes: {
      title?: { value: string | null } | null;
      content?: { value: string | null } | null;
      symbol?: { reference: { image?: { url: string } | null } | null } | null;
    }[];
  } | null;
} | null;

export function parseDisclosures(raw: RawDisclosures | undefined): Disclosure[] {
  return (raw?.references?.nodes ?? []).flatMap((node) =>
    node.title?.value
      ? [{
          title: node.title.value,
          content: node.content?.value ?? null,
          symbol: node.symbol?.reference?.image?.url ?? null,
        }]
      : []
  );
}

// Each disclosure gets its own box. A product without any falls back to a single box
// of the notices found at the end of its description, so nothing goes missing before
// its disclosures are attached.
export function resolveNotices(
  descriptionHtml: string,
  disclosures: Disclosure[]
): { body: string; notices: Notice[] } {
  if (disclosures.length > 0) {
    return {
      body: descriptionHtml,
      notices: disclosuresToNotices(disclosures),
    };
  }

  const { body, notices } = splitNotices(descriptionHtml);
  if (notices.length === 0) return { body, notices: [] };
  return {
    body,
    notices: [
      {
        title: 'Safety & Notices',
        summary: noticeHazards(notices).join(' · ') || null,
        symbol: null,
        html: notices.map((notice) => `<p>${notice}</p>`).join(''),
      },
    ],
  };
}

export function disclosuresToNotices(disclosures: Disclosure[]): Notice[] {
  return disclosures.map((d) => ({
    title: d.title,
    summary: null,
    symbol: d.symbol,
    html: richTextToHtml(d.content),
  }));
}

export function disclosuresToText(disclosures: Disclosure[]): string {
  return disclosures
    .map((d) => {
      const root = parseRichText(d.content);
      return `${d.title}: ${root ? richTextToPlain(root) : ''}`.trim();
    })
    .join(' ');
}

// Rich text fields arrive as a JSON tree rather than HTML.
type RichTextNode = {
  type: string;
  value?: string;
  bold?: boolean;
  italic?: boolean;
  url?: string;
  listType?: 'ordered' | 'unordered';
  children?: RichTextNode[];
};

function parseRichText(json: string | null): RichTextNode | null {
  if (!json) return null;
  try {
    return JSON.parse(json) as RichTextNode;
  } catch {
    return { type: 'paragraph', children: [{ type: 'text', value: json }] };
  }
}

function richTextToHtml(json: string | null): string {
  const root = parseRichText(json);
  return root ? renderNode(root) : '';
}

function renderNode(node: RichTextNode): string {
  if (node.type === 'text') {
    let html = escapeHtml(node.value ?? '').replace(/\n/g, '<br>');
    if (node.bold) html = `<strong>${html}</strong>`;
    if (node.italic) html = `<em>${html}</em>`;
    return html;
  }
  const inner = (node.children ?? []).map(renderNode).join('');
  switch (node.type) {
    case 'paragraph':
    case 'heading': // The box's title is already the heading.
      return inner && `<p>${inner}</p>`;
    case 'list':
      return node.listType === 'ordered' ? `<ol>${inner}</ol>` : `<ul>${inner}</ul>`;
    case 'list-item':
      return `<li>${inner}</li>`;
    case 'link':
      return /^(https?:|mailto:|tel:|\/)/i.test(node.url ?? '')
        ? `<a href="${escapeHtml(node.url!)}">${inner}</a>`
        : inner;
    default:
      return inner;
  }
}

function richTextToPlain(node: RichTextNode): string {
  if (node.type === 'text') return node.value ?? '';
  const inline = node.type === 'paragraph' || node.type === 'heading' || node.type === 'link';
  return (node.children ?? []).map(richTextToPlain).join(inline ? '' : ' ');
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// The fallback: paragraphs at the end of the description that are entirely in
// italics are taken as notices, and anything else stays in the description.
function splitNotices(html: string): { body: string; notices: string[] } {
  const notices: string[] = [];
  let rest = html.trimEnd();

  while (rest.endsWith('</p>')) {
    const start = rest.lastIndexOf('<p');
    const paragraph = rest.slice(start).match(/^<p(?:\s[^>]*)?>([\s\S]*)<\/p>$/);
    if (!paragraph) break;
    const inner = paragraph[1];

    if (!isBlank(inner)) {
      const outsideItalics = inner.replace(/<(em|i)(?:\s[^>]*)?>[\s\S]*?<\/\1>/g, '');
      if (!isBlank(outsideItalics)) break;
      // Shopify's editor leaves inline font sizes behind that would beat ours.
      notices.unshift(inner.replace(/\sstyle="[^"]*"/g, ''));
    }
    rest = rest.slice(0, start).trimEnd();
  }

  return notices.length ? { body: rest, notices } : { body: html, notices };
}

function isBlank(html: string): boolean {
  if (/<(img|iframe|video)\b/i.test(html)) return false;
  return html.replace(/<[^>]*>/g, '').replace(/&nbsp;|\u00a0/g, ' ').trim() === '';
}

const HAZARDS: [RegExp, string][] = [
  [/if swallowed/i, 'Harmful if swallowed'],
  [/child-resistant/i, 'Not child-resistant'],
  [/strong magnets/i, 'Strong magnets'],
  [/risk of tipping/i, 'Can still tip'],
  [/direct flame/i, 'Keep away from flame'],
];

function noticeHazards(notices: string[]): string[] {
  const text = notices.join(' ');
  return HAZARDS.filter(([pattern]) => pattern.test(text)).map(([, label]) => label);
}
