import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { marked } from 'marked';
import { parse as parseYaml } from 'yaml';
import { z } from 'zod';

export interface Guide {
  slug: string;
  title: string;
  description: string;
  order: number;
  html: string;
}

const guideMeta = z.object({
  title: z.string().min(1),
  description: z.string().min(1).max(160),
  order: z.number().int(),
});

// Separa o cabeçalho YAML (entre ---) do texto em Markdown.
export function splitFrontmatter(text: string): { data: unknown; body: string } {
  const match = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) return { data: {}, body: text };
  return { data: parseYaml(match[1]), body: match[2] };
}

export function renderMarkdown(markdown: string): string {
  return marked.parse(markdown, { async: false });
}

export function parseGuide(slug: string, text: string): Guide {
  const { data, body } = splitFrontmatter(text);
  const meta = guideMeta.safeParse(data);
  if (!meta.success) throw new Error(`Guia ${slug}: cabeçalho inválido (${meta.error.message})`);
  return { slug, ...meta.data, html: renderMarkdown(body) };
}

function markdownFiles(dir: string): string[] {
  try {
    return readdirSync(dir).filter((f) => f.endsWith('.md'));
  } catch {
    return [];
  }
}

export function loadGuides(dir: string): Guide[] {
  return markdownFiles(dir)
    .map((f) => parseGuide(f.slice(0, -3), readFileSync(join(dir, f), 'utf8')))
    .sort((a, b) => a.order - b.order);
}

// Textos das fichas, por id da molécula, já em HTML.
export function loadArticles(dir: string): Map<string, string> {
  return new Map(
    markdownFiles(dir).map((f) => [
      f.slice(0, -3),
      renderMarkdown(readFileSync(join(dir, f), 'utf8')),
    ]),
  );
}

// Links internos que apontam para fichas ou guias que não existem.
export function brokenLinks(html: string, moleculeIds: string[], guideSlugs: string[]): string[] {
  const valid = new Set([
    '/',
    '/moleculas',
    '/guias',
    '/como-jogar',
    '/sobre',
    ...moleculeIds.map((id) => `/moleculas/${id}`),
    ...guideSlugs.map((slug) => `/guias/${slug}`),
  ]);
  return [...html.matchAll(/href="(\/[^"#?]*)/g)]
    .map((m) => m[1].replace(/\/$/, '') || '/')
    .filter((href) => !valid.has(href));
}
