import type { BlogPost } from "../data/blog";
import { essayEntry, SERIES, themeById } from "../data/journal";

/**
 * Lower case, without diacritics, so that "natya" finds "Nāṭya". Every letter
 * stays one letter: a position in the result is the same position in the text.
 */
const fold = (text: string) =>
  text.replace(/[^\x00-\x7f]/g, (c) => {
    if (c === "’" || c === "‘") return "'";
    const plain = c.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    return plain.length === c.length ? plain : c;
  }).replace(/[A-Z\u0080-\uffff]/g, (c) => (c.toLowerCase().length === 1 ? c.toLowerCase() : c));

interface Indexed {
  about: string;
  text: string;
  folded: string;
}

const cache = new WeakMap<BlogPost, Indexed>();
function indexed(post: BlogPost): Indexed {
  const known = cache.get(post);
  if (known) return known;
  const { themes, series, type } = essayEntry(post);
  const about = fold(
    [post.title, post.excerpt, type, ...(post.tags ?? []), ...themes.map((t) => themeById(t)?.title), series && SERIES[series.id]?.title, series?.subtitle]
      .filter(Boolean).join(" \n ").normalize("NFC"),
  );
  const text = (post.content ?? [])
    .filter((b) => b.type === "text" || b.type === "heading")
    .map((b) => b.content.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/\*+/g, ""))
    .join(" ").replace(/\s+/g, " ").normalize("NFC");
  const entry = { about, text, folded: fold(text) };
  cache.set(post, entry);
  return entry;
}

export interface Match {
  post: BlogPost;
  /** Where the words were found, when only the article's own text has them. */
  passage?: { before: string; found: string; after: string };
}

/** The posts that hold every word of the query, in their given order. */
export function searchEssays(posts: BlogPost[], query: string): Match[] {
  const words = fold(query.normalize("NFC")).split(/\s+/).filter(Boolean);
  if (!words.length) return posts.map((post) => ({ post }));
  return posts.flatMap((post) => {
    const { about, text, folded } = indexed(post);
    if (!words.every((w) => about.includes(w) || folded.includes(w))) return [];
    const missing = words.find((w) => !about.includes(w));
    if (!missing) return [{ post }];
    // Prefer the whole phrase to a single word of it.
    const phrase = words.join(" ");
    const whole = folded.indexOf(phrase);
    const at = whole >= 0 ? whole : folded.indexOf(missing);
    const end = at + (whole >= 0 ? phrase : missing).length;
    const start = at < 60 ? 0 : text.indexOf(" ", at - 60) + 1;
    const stop = end + 70 >= text.length ? text.length : text.lastIndexOf(" ", end + 70);
    return [{
      post,
      passage: { before: (start ? "… " : "") + text.slice(Math.min(start, at), at), found: text.slice(at, end), after: text.slice(end, Math.max(stop, end)) + (stop < text.length ? " …" : "") },
    }];
  });
}
