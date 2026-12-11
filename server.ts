import express from "express";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const ALLOWED_USERNAMES = new Set([
  "paulinhodosleiloes",
  "futcearense",
  "novojovem.ce",
  "marcaodaema",
  "vozaocast_",
  "franklin.motos",
]);

interface CachedAvatar {
  buffer: Buffer;
  contentType: string;
  expiresAt: number;
}

interface LiveInstagramPost {
  shortcode: string;
  url: string;
  isVideo: boolean;
  isCarousel: boolean;
  likes: number | null;
  comments: number | null;
  caption: string;
  thumbUrl: string;
}

interface CachedPosts {
  posts: LiveInstagramPost[];
  expiresAt: number;
}

const AVATAR_CACHE_TTL_MS = 6 * 60 * 60 * 1000; // 6 hours
const POSTS_CACHE_TTL_MS = 2 * 60 * 60 * 1000; // 2 hours
const DRIVE_THUMB_TTL_MS = 6 * 60 * 60 * 1000; // 6 hours
const avatarCache = new Map<string, CachedAvatar>();
const postsCache = new Map<string, CachedPosts>();
const postImageCache = new Map<string, CachedAvatar>();
const driveThumbCache = new Map<string, CachedAvatar>();

async function fetchLiveInstagramAvatar(
  username: string
): Promise<{ buffer: Buffer; contentType: string } | null> {
  try {
    const embedRes = await fetch(`https://www.instagram.com/${username}/embed/`, {
      headers: {
        "User-Agent": "facebookexternalhit/1.1",
        Accept: "text/html,application/xhtml+xml",
      },
      signal: AbortSignal.timeout(6000),
    });

    if (!embedRes.ok) return null;
    const html = await embedRes.text();

    const match = html.match(/profile_pic_url\\":\\"(https?:[^"]+)\\"/);
    if (!match?.[1]) return null;

    const imageUrl = match[1]
      .replace(/\\\\\\\//g, "/")
      .replace(/\\\//g, "/")
      .replace(/\\u0026/g, "&");

    const imgRes = await fetch(imageUrl, {
      headers: {
        "User-Agent": "Mozilla/5.0",
      },
      signal: AbortSignal.timeout(6000),
    });

    if (!imgRes.ok) return null;

    const contentType = imgRes.headers.get("content-type") || "image/jpeg";
    if (!contentType.startsWith("image/")) return null;

    const buffer = Buffer.from(await imgRes.arrayBuffer());
    if (buffer.length === 0) return null;

    return { buffer, contentType };
  } catch {
    return null;
  }
}

async function fetchLiveInstagramPosts(
  username: string
): Promise<LiveInstagramPost[] | null> {
  const now = Date.now();
  const cached = postsCache.get(username);
  if (cached && cached.expiresAt > now) {
    return cached.posts;
  }

  try {
    const embedRes = await fetch(`https://www.instagram.com/${username}/embed/`, {
      headers: {
        "User-Agent": "facebookexternalhit/1.1",
        Accept: "text/html,application/xhtml+xml",
      },
      signal: AbortSignal.timeout(7000),
    });

    if (!embedRes.ok) return null;
    const html = await embedRes.text();
    const ctxMatch = html.match(/"contextJSON":"((?:[^"\\]|\\.)+)"/);
    if (!ctxMatch?.[1]) return null;

    const data = JSON.parse(JSON.parse(`"${ctxMatch[1]}"`));
    const mediaList: any[] = data?.context?.graphql_media || [];
    const posts: LiveInstagramPost[] = mediaList
      .slice(0, 3)
      .map((item) => {
        const m = item.shortcode_media || item;
        const shortcode = String(m.shortcode || "");
        const isVideo = Boolean(m.is_video);
        const isCarousel = m.__typename === "GraphSidecar";
        const captionRaw = m.edge_media_to_caption?.edges?.[0]?.node?.text || "";
        const caption = String(captionRaw).replace(/\s+/g, " ").trim().slice(0, 120);
        const likes =
          typeof m.edge_liked_by?.count === "number"
            ? m.edge_liked_by.count
            : typeof m.edge_media_preview_like?.count === "number"
            ? m.edge_media_preview_like.count
            : null;
        const comments =
          typeof m.edge_media_to_comment?.count === "number"
            ? m.edge_media_to_comment.count
            : typeof m.edge_media_preview_comment?.count === "number"
            ? m.edge_media_preview_comment.count
            : null;
        const thumbUrl = String(m.thumbnail_src || m.display_url || "");
        const url = isVideo
          ? `https://www.instagram.com/reel/${shortcode}/`
          : `https://www.instagram.com/p/${shortcode}/`;

        return {
          shortcode,
          url,
          isVideo,
          isCarousel,
          likes,
          comments,
          caption,
          thumbUrl,
        };
      })
      .filter((p) => Boolean(p.shortcode));

    if (posts.length === 0) return null;

    postsCache.set(username, {
      posts,
      expiresAt: now + POSTS_CACHE_TTL_MS,
    });
    return posts;
  } catch {
    return null;
  }
}

function readLocalFallbackFile(folder: string, filename: string): Buffer | null {
  const candidates = [
    path.join(__dirname, "public", folder, filename),
    path.join(__dirname, "dist", folder, filename),
  ];

  for (const candidate of candidates) {
    if (fs.existsSync(candidate)) {
      return fs.readFileSync(candidate);
    }
  }
  return null;
}

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT || 3000);

  app.get("/api/instagram-avatar/:username", async (req, res) => {
    const username = req.params.username?.trim().toLowerCase();
    if (!username || !ALLOWED_USERNAMES.has(username)) {
      res.status(404).end();
      return;
    }

    const now = Date.now();
    const cached = avatarCache.get(username);
    if (cached && cached.expiresAt > now) {
      res.setHeader("Content-Type", cached.contentType);
      res.setHeader("Cache-Control", "public, max-age=21600");
      res.send(cached.buffer);
      return;
    }

    const live = await fetchLiveInstagramAvatar(username);
    if (live) {
      avatarCache.set(username, {
        buffer: live.buffer,
        contentType: live.contentType,
        expiresAt: now + AVATAR_CACHE_TTL_MS,
      });
      res.setHeader("Content-Type", live.contentType);
      res.setHeader("Cache-Control", "public, max-age=21600");
      res.send(live.buffer);
      return;
    }

    const fallback = readLocalFallbackFile("avatars", `${username}.jpg`);
    if (fallback) {
      res.setHeader("Content-Type", "image/jpeg");
      res.setHeader("Cache-Control", "public, max-age=3600");
      res.send(fallback);
      return;
    }

    res.status(404).end();
  });

  app.get("/api/instagram-posts/:username", async (req, res) => {
    const username = req.params.username?.trim().toLowerCase();
    if (!username || !ALLOWED_USERNAMES.has(username)) {
      res.status(404).json({ posts: [] });
      return;
    }

    const livePosts = await fetchLiveInstagramPosts(username);
    if (!livePosts) {
      res.status(503).json({ posts: [] });
      return;
    }

    res.setHeader("Cache-Control", "public, max-age=3600");
    res.json({
      posts: livePosts.map((post, idx) => ({
        shortcode: post.shortcode,
        url: post.url,
        isVideo: post.isVideo,
        isCarousel: post.isCarousel,
        likes: post.likes,
        comments: post.comments,
        caption: post.caption,
        imageUrl: `/api/instagram-post-image/${username}/${idx + 1}`,
        fallbackImageUrl: `/posts/${username}_${idx + 1}.jpg`,
      })),
    });
  });

  app.get("/api/instagram-post-image/:username/:index", async (req, res) => {
    const username = req.params.username?.trim().toLowerCase();
    const index = Number(req.params.index);
    if (!username || !ALLOWED_USERNAMES.has(username) || !Number.isInteger(index) || index < 1 || index > 3) {
      res.status(404).end();
      return;
    }

    const cacheKey = `${username}:${index}`;
    const now = Date.now();
    const cachedImg = postImageCache.get(cacheKey);
    if (cachedImg && cachedImg.expiresAt > now) {
      res.setHeader("Content-Type", cachedImg.contentType);
      res.setHeader("Cache-Control", "public, max-age=7200");
      res.send(cachedImg.buffer);
      return;
    }

    const posts = await fetchLiveInstagramPosts(username);
    const targetPost = posts?.[index - 1];
    if (targetPost?.thumbUrl) {
      try {
        const imgRes = await fetch(targetPost.thumbUrl, {
          headers: { "User-Agent": "Mozilla/5.0" },
          signal: AbortSignal.timeout(6000),
        });
        const contentType = imgRes.headers.get("content-type") || "image/jpeg";
        if (imgRes.ok && contentType.startsWith("image/")) {
          const buffer = Buffer.from(await imgRes.arrayBuffer());
          if (buffer.length > 0) {
            postImageCache.set(cacheKey, {
              buffer,
              contentType,
              expiresAt: now + POSTS_CACHE_TTL_MS,
            });
            res.setHeader("Content-Type", contentType);
            res.setHeader("Cache-Control", "public, max-age=7200");
            res.send(buffer);
            return;
          }
        }
      } catch {
        // Fall through to local fallback thumbnail
      }
    }

    const fallback = readLocalFallbackFile("posts", `${username}_${index}.jpg`);
    if (fallback) {
      res.setHeader("Content-Type", "image/jpeg");
      res.setHeader("Cache-Control", "public, max-age=3600");
      res.send(fallback);
      return;
    }

    res.status(404).end();
  });

  app.get("/api/instagram-shortcode-image/:shortcode", async (req, res) => {
    const shortcode = req.params.shortcode?.trim();
    if (!shortcode || !/^[A-Za-z0-9_-]{5,20}$/.test(shortcode)) {
      res.status(404).end();
      return;
    }

    // Prefer our verified local high-resolution thumbnail first for instant load
    const localImg = readLocalFallbackFile("top-posts", `${shortcode}.jpg`);
    if (localImg) {
      res.setHeader("Content-Type", "image/jpeg");
      res.setHeader("Cache-Control", "public, max-age=86400");
      res.send(localImg);
      return;
    }

    const cacheKey = `shortcode:${shortcode}`;
    const now = Date.now();
    const cachedImg = postImageCache.get(cacheKey);
    if (cachedImg && cachedImg.expiresAt > now) {
      res.setHeader("Content-Type", cachedImg.contentType);
      res.setHeader("Cache-Control", "public, max-age=7200");
      res.send(cachedImg.buffer);
      return;
    }

    // Attempt live fetch via Instagram media endpoint
    try {
      const imgRes = await fetch(`https://www.instagram.com/p/${shortcode}/media/?size=l`, {
        headers: {
          "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
        },
        redirect: "follow",
        signal: AbortSignal.timeout(6000),
      });
      const contentType = imgRes.headers.get("content-type") || "image/jpeg";
      if (imgRes.ok && contentType.startsWith("image/")) {
        const buffer = Buffer.from(await imgRes.arrayBuffer());
        if (buffer.length > 1000) {
          postImageCache.set(cacheKey, {
            buffer,
            contentType,
            expiresAt: now + POSTS_CACHE_TTL_MS,
          });
          res.setHeader("Content-Type", contentType);
          res.setHeader("Cache-Control", "public, max-age=7200");
          res.send(buffer);
          return;
        }
      }
    } catch {
      // Fall through to 404 so frontend displays crisp collab poster
    }

    res.status(404).end();
  });

  app.get("/api/drive-thumbnail/:fileId", async (req, res) => {
    const fileId = req.params.fileId?.trim();
    if (!fileId || !/^[A-Za-z0-9_-]{10,80}$/.test(fileId)) {
      res.status(404).end();
      return;
    }

    const localThumb =
      readLocalFallbackFile("drive-thumbs", `${fileId}.jpg`) ??
      readLocalFallbackFile("drive-images", `${fileId}.jpg`);
    if (localThumb) {
      res.setHeader("Content-Type", "image/jpeg");
      res.setHeader("Cache-Control", "public, max-age=86400");
      res.send(localThumb);
      return;
    }

    const now = Date.now();
    const cached = driveThumbCache.get(fileId);
    if (cached && cached.expiresAt > now) {
      res.setHeader("Content-Type", cached.contentType);
      res.setHeader("Cache-Control", "public, max-age=21600");
      res.send(cached.buffer);
      return;
    }

    try {
      const thumbRes = await fetch(
        `https://drive.google.com/thumbnail?id=${encodeURIComponent(fileId)}&sz=w800`,
        {
          headers: {
            "User-Agent":
              "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36",
          },
          redirect: "follow",
          signal: AbortSignal.timeout(7000),
        }
      );

      const contentType = thumbRes.headers.get("content-type") || "image/jpeg";
      if (thumbRes.ok && contentType.startsWith("image/")) {
        const buffer = Buffer.from(await thumbRes.arrayBuffer());
        if (buffer.length > 500) {
          driveThumbCache.set(fileId, {
            buffer,
            contentType,
            expiresAt: now + DRIVE_THUMB_TTL_MS,
          });
          res.setHeader("Content-Type", contentType);
          res.setHeader("Cache-Control", "public, max-age=21600");
          res.send(buffer);
          return;
        }
      }
    } catch {
      // Fall through to 404 so frontend displays styled monochrome poster
    }

    res.status(404).end();
  });

  app.get("/api/showcase-assets", (_req, res) => {
    const checkAsset = (relPath: string) =>
      fs.existsSync(path.join(__dirname, "public", relPath)) ||
      fs.existsSync(path.join(__dirname, "dist", relPath));

    res.json({
      hasModel: checkAsset("models/product.glb"),
      hasFrontTexture: checkAsset("textures/front.webp"),
      hasBackTexture: checkAsset("textures/back.webp"),
    });
  });

  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.join(__dirname, "dist");
    app.use(express.static(distDir));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distDir, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
