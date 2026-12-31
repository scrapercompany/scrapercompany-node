// AUTO-GENERATED from spec/openapi.json by tools/generate.py. Do not edit by hand.
// biome-ignore-all lint: generated file
// biome-ignore-all format: generated file
/* eslint-disable */


import type { ApiResponse, RequestOptions, Transport } from '../../core.js';
import type * as T from '../types.js';


/** YouTube: https://scrapercompany.com/youtube-api */
export class Youtube {
  constructor(private readonly client: Transport) {}

  /**
   * YouTube search: videos, Shorts, channels, playlists.
   *
   * One page (~20 rows) of YouTube search results, split by kind.
   *
   * `videos` carry the id, title, channel (id, handle, verified badge),
   * exact `views` when YouTube prints them exactly (`views_text` always,
   * verbatim), the relative `published_time` verbatim, `length` and
   * `length_seconds`, the description snippet and YouTube's badges ("4K",
   * "CC", "LIVE", "New") verbatim; live rows carry `watching`. `shorts`,
   * `channels` and `playlists` (incl. courses) come in their own arrays.
   * Anything else on the page — ads, shelves, promos — is counted in
   * `skipped_items` by kind, never mixed in. Filters are encoded
   * as YouTube's own `sp`; `next_page_token` pages on (send it with `q`
   * only). An empty page is not charged.
   *
   * Credits: 2 (an empty answer and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/youtube-search
   */
  search(
    params: T.YouTubeSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/youtube/search', { body: params }, options);
  }

  /**
   * One YouTube video's metadata, counts and chapters.
   *
   * One video's metadata, counts and chapters.
   *
   * Exact `views`, `length_seconds` and `likes` (falling back to the like
   * button's own text when YouTube hides the exact count);
   * `published_date`/`upload_date`
   * are YouTube's ISO timestamps; `date_text` and `relative_date_text` the
   * watch page's own wording. The full description, keywords, category,
   * hashtags, live flags (`is_live`, `live_broadcast`), `is_family_safe`,
   * thumbnails and chapters (`source` says whether the creator or YouTube
   * made them) complete it. Accepts an id or any video URL. A removed,
   * private or never-existing video is a 404; an age-gated video answers
   * its metadata with `age_restricted: true`.
   *
   * Credits: 2 (an empty answer, an unknown or private video, and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/youtube-video
   */
  video(
    params: T.YouTubeVideoRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/youtube/video', { body: params }, options);
  }

  /**
   * A YouTube video's transcript as timed segments.
   *
   * One caption track as `segments` (`start_s`, `duration_s`, `text`)
   * plus the joined `text`, and `available_languages` (code, name, `kind`
   * `manual` or `asr` for auto-generated, `translatable`).
   *
   * `lang` picks the
   * track (creator captions over auto-generated; omit for English, else
   * YouTube's default). Entities are decoded, line breaks become spaces,
   * empty cues are dropped. A video without captions, or without a track in
   * `lang`, is a 404 (not charged); an age-gated video is a 404 that says
   * so. Machine translation (`tlang`) is not offered: YouTube answered it
   * with HTTP 429 on every measured attempt.
   *
   * Credits: 2 (an empty answer, an unknown or private video, and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/youtube-transcript
   */
  transcript(
    params: T.YouTubeTranscriptRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/youtube/transcript', { body: params }, options);
  }

  /**
   * One page of a YouTube video's comments or replies.
   *
   * One page (~20 threads) of a video's comments.
   *
   * Each comment carries its id, text, the relative `published_time`
   * verbatim (with "(edited)"), the author (name, channel id, handle,
   * avatar, verified), `likes` and `reply_count` as exact integers when
   * YouTube prints them exactly ("14K" stays in `likes_text` only),
   * `is_pinned` with YouTube's `pinned_text`, `is_hearted` (creator heart)
   * and `author_is_creator`. `replies_page_token` reads a thread's replies
   * through this same route. `total_comments_text` is the header's count.
   * Comments turned off answer `comments_disabled: true` with YouTube's
   * message and no comments (not charged). A live stream has live chat
   * instead of comments and answers the same way, with a message saying
   * so (not charged).
   *
   * Credits: 2 (an empty answer, an unknown or private video, and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/youtube-comments
   */
  comments(
    params?: T.YouTubeCommentsRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/youtube/comments', { body: params ?? {} }, options);
  }

  /**
   * A YouTube playlist's header and videos.
   *
   * One playlist's header plus its videos, one page per call.
   *
   * Pass a playlist id or URL, or `page_token` for the next page (then
   * `playlist` is null in the answer). Order is the playlist's own order.
   * A private or deleted playlist is a 404. An empty page is not charged.
   *
   * Credits: 2 per page (an empty page, a private or deleted playlist and failed requests are
   * free)
   *
   * @see https://scrapercompany.com/docs/reference/youtube-playlist
   */
  playlist(
    params?: T.YouTubePlaylistRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/youtube/playlist', { body: params ?? {} }, options);
  }

  /**
   * YouTube trending videos for one country.
   *
   * YouTube Charts trending music videos for `gl`, in chart order.
   *
   * YouTube retired the general Trending feed; Charts is its replacement and the answer names it
   * in `chart`. Position is the chart rank. An empty page is not charged.
   *
   * Credits: 2 per chart page (an empty page and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/youtube-trending
   */
  trending(
    params?: T.YouTubeTrendingRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/youtube/trending', { body: params ?? {} }, options);
  }

  /**
   * YouTube channels matching a keyword.
   *
   * Channels matching `q` (YouTube search with the channel type).
   *
   * Returns the search shape with `channels` filled. An empty page is not charged. Use `POST
   * /v1/youtube/channel` for one channel's videos. A `page_token` already carries the channel
   * filter, so later pages send it alone (YouTube refuses filters next to a continuation).
   *
   * Credits: 2 per page (an empty page and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/youtube-channels
   */
  channels(
    params: T.YouTubeChannelsRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/youtube/channels', { body: params }, options);
  }

  /**
   * A YouTube channel's metadata and latest videos.
   *
   * A channel's header and metadata plus its Videos tab, newest first, one ~30-video page per
   * call.
   *
   * Pass an `@handle`, a channel URL or a `UC…` id. `channel` carries the
   * title, handle, `subscribers_text` and
   * `video_count_text` verbatim ("27.9M subscribers", "5.8K videos"), the
   * full description, keywords, RSS URL, avatar, banner and the header's
   * first link (`more_links_text` says how many more YouTube folds away).
   * `videos` rows carry views and the relative age verbatim as YouTube
   * prints them on the grid ("47K views", "16 hours ago"); a channel with
   * no Videos tab answers its metadata with no videos. With `page_token`
   * the answer is the next page of `videos` only (an empty page is not
   * charged). An unknown handle or id is a 404.
   *
   * Credits: 2 (an empty answer, an unknown channel and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/youtube-channel
   */
  channel(
    params?: T.YouTubeChannelRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/youtube/channel', { body: params ?? {} }, options);
  }
}

/** AniList: https://scrapercompany.com/apis */
export class Anilist {
  constructor(private readonly client: Transport) {}

  /**
   * Search AniList anime and manga by keyword, genre, year, and sort.
   *
   * Search AniList anime and manga titles with scores, popularity, episodes/chapters, genres, and
   * cover art.
   *
   * Credits: 2 per page of up to 50 titles (an empty page and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/anilist-search
   */
  search(
    params?: T.AniListSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/anilist/search', { body: params ?? {} }, options);
  }

  /**
   * Read complete AniList anime or manga details by numeric ID.
   *
   * Fetch full AniList title metadata including studios, MAL ID, trailer, banner, genres, and
   * synopsis.
   *
   * Credits: 2 (an unknown title and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/anilist-media
   */
  media(
    params: T.AniListMediaRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/anilist/media', { body: params }, options);
  }
}

/** Bilibili: https://scrapercompany.com/apis */
export class Bilibili {
  constructor(private readonly client: Transport) {}

  /**
   * Search Bilibili videos by keyword.
   *
   * Search Bilibili videos with sort options (totalrank, click, pubdate, dm, stow).
   *
   * Credits: 2 per page of 20 videos (an empty page and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/bilibili-search
   */
  search(
    params: T.BilibiliSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/bilibili/search', { body: params }, options);
  }

  /**
   * List trending and popular Bilibili videos.
   *
   * Fetch paginated trending/popular Bilibili videos with views, danmaku, likes, coins, and
   * creator info.
   *
   * Credits: 2 per page of up to 50 videos (an empty page and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/bilibili-popular
   */
  popular(
    params?: T.BilibiliPopularRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/bilibili/popular', { body: params ?? {} }, options);
  }

  /**
   * Read full metadata and stats for one Bilibili video.
   *
   * Fetch full Bilibili video metadata by BV ID, av ID, or video URL.
   *
   * Credits: 2 (an unknown video and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/bilibili-video
   */
  video(
    params: T.BilibiliVideoRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/bilibili/video', { body: params }, options);
  }

  /**
   * Read paginated comments on a Bilibili video.
   *
   * Fetch paginated comments on a Bilibili video by BV ID, aid, or video URL.
   *
   * Credits: 2 per page of up to 40 comments (an empty page, an unknown video and failed requests
   * are free)
   *
   * @see https://scrapercompany.com/docs/reference/bilibili-comments
   */
  comments(
    params: T.BilibiliCommentsRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/bilibili/comments', { body: params }, options);
  }

  /**
   * Read a Bilibili creator profile card.
   *
   * Fetch a Bilibili creator profile card by numeric mid or space.bilibili.com URL.
   *
   * Credits: 2 (an unknown creator and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/bilibili-user
   */
  user(
    params: T.BilibiliUserRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/bilibili/user', { body: params }, options);
  }
}

/** Bluesky: https://scrapercompany.com/apis */
export class Bluesky {
  constructor(private readonly client: Transport) {}

  /**
   * Search Bluesky accounts and creators by keyword.
   *
   * Search Bluesky handles, display names, and bios with cursor pagination.
   *
   * Credits: 2 per page of up to 100 accounts (an empty page and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/bluesky-users
   */
  users(
    params: T.BlueskyUsersRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/bluesky/users', { body: params }, options);
  }

  /**
   * Read a Bluesky user profile by handle, DID, or URL.
   *
   * Fetch a Bluesky profile: DID, handle, display name, bio, follower/following/post counts, and
   * media.
   *
   * Credits: 2 (an unknown account and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/bluesky-profile
   */
  profile(
    params: T.BlueskyProfileRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/bluesky/profile', { body: params }, options);
  }

  /**
   * Read posts from a Bluesky account feed.
   *
   * Fetch cursor-paginated posts from a Bluesky account with likes, reposts, replies, quotes, and
   * embeds.
   *
   * Credits: 2 per page of up to 100 posts (an empty page, an unknown account and failed requests
   * are free)
   *
   * @see https://scrapercompany.com/docs/reference/bluesky-posts
   */
  posts(
    params: T.BlueskyPostsRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/bluesky/posts', { body: params }, options);
  }

  /**
   * Read a Bluesky post and its nested replies.
   *
   * Fetch a Bluesky post and flattened reply tree from a bsky.app post URL or at:// URI.
   *
   * Credits: 2 per thread (an unknown post and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/bluesky-thread
   */
  thread(
    params: T.BlueskyThreadRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/bluesky/thread', { body: params }, options);
  }
}

/** Dribbble: https://scrapercompany.com/apis */
export class Dribbble {
  constructor(private readonly client: Transport) {}

  /**
   * Search Dribbble designers and agencies.
   *
   * Search Dribbble's public designer and agency directory with rates, skills, ratings, and
   * portfolio links.
   *
   * Credits: 2 per page (an empty page and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/dribbble-designers
   */
  designers(
    params?: T.DribbbleDesignersRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/dribbble/designers', { body: params ?? {} }, options);
  }

  /**
   * Read a public Dribbble designer profile and shots.
   *
   * Fetch a Dribbble designer or studio profile and their published portfolio shots.
   *
   * Credits: 2 (an unknown profile and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/dribbble-profile
   */
  profile(
    params: T.DribbbleProfileRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/dribbble/profile', { body: params }, options);
  }
}

/** Facebook Pages: https://scrapercompany.com/apis */
export class FacebookPages {
  constructor(private readonly client: Transport) {}

  /**
   * Fetch public Facebook Page profile, followers and category.
   *
   * Fetch public Facebook Page profile metadata (followers, talking about, category, bio, avatar).
   *
   * Credits: 2 per page (an unknown or unavailable page and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/facebook-page
   */
  page(
    params: T.FacebookPageRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/facebook/page', { body: params }, options);
  }

  /**
   * Fetch recent public posts from a Facebook Page.
   *
   * Fetch recent public posts (text, timestamp, reactions, permalink) and metadata from a Facebook
   * Page.
   *
   * Credits: 2 per call. Facebook shows visitors who are not logged in only the page's latest
   * post, so this usually returns one post (free when neither the page nor a post is found, and
   * when the request fails)
   *
   * @see https://scrapercompany.com/docs/reference/facebook-page-posts
   */
  posts(
    params: T.FacebookPagePostsRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/facebook/page_posts', { body: params }, options);
  }
}

/** Genius Music: https://scrapercompany.com/apis */
export class GeniusMusic {
  constructor(private readonly client: Transport) {}

  /**
   * Search Genius songs, artists and albums, or songs by a lyric phrase.
   *
   * Search the Genius catalog by keyword for songs, artists or albums, or for songs whose lyrics
   * match a phrase. Lyrics are not returned.
   *
   * Credits: 2 per call of up to 30 results (no results and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/genius-search
   */
  search(
    params: T.GeniusSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/genius/search', { body: params }, options);
  }

  /**
   * Read full Genius song metadata, producers, writers, and media links.
   *
   * Fetch Genius song details: album, producers, writers, featured artists, pageviews, and
   * streaming links.
   *
   * Credits: 2 (an unknown song and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/genius-song
   */
  song(params: T.GeniusSongRequest, options?: RequestOptions): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/genius/song', { body: params }, options);
  }

  /**
   * Read Genius artist profile, socials, verification, and bio.
   *
   * Fetch Genius artist metadata, alternate names, followers, social handles, and bio by artist
   * ID.
   *
   * Credits: 2 (an unknown artist and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/genius-artist
   */
  artist(
    params: T.GeniusArtistRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/genius/artist', { body: params }, options);
  }
}

/** Goodreads: https://scrapercompany.com/apis */
export class Goodreads {
  constructor(private readonly client: Transport) {}

  /**
   * Search Goodreads books by title, author or ISBN.
   *
   * Search Goodreads books returning book IDs, authors, average ratings, rating counts and covers.
   *
   * Credits: 2 per page of up to 20 books (an empty page and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/goodreads-search
   */
  search(
    params: T.GoodreadsSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/goodreads/search', { body: params }, options);
  }

  /**
   * Fetch full Goodreads book details, ISBN, genres and ratings.
   *
   * Fetch full Goodreads book metadata: ISBN, page count, format, language, genres, awards and
   * description.
   *
   * Credits: 2 (an unknown book and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/goodreads-book
   */
  book(
    params: T.GoodreadsBookRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/goodreads/book', { body: params }, options);
  }
}

/** Instagram: https://scrapercompany.com/apis */
export class Instagram {
  constructor(private readonly client: Transport) {}

  /**
   * One public Instagram profile.
   *
   * One public Instagram profile: full name, biography, exact follower/following counts, post
   * count, verification, avatar.
   *
   * A private account that exists answers with `private: true`. A missing account is a 404. Can
   * take several seconds.
   *
   * Credits: 3 (an unknown account and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/instagram-profile
   */
  profile(
    params: T.InstagramProfileRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/instagram/profile', { body: params }, options);
  }

  /**
   * One grid page of an Instagram profile's posts.
   *
   * The profile's post grid (~12 posts): code, caption, image, media type and post link. An empty
   * grid is not charged.
   *
   * Credits: 3 per page (a private or empty profile and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/instagram-posts
   */
  posts(
    params: T.InstagramPostsRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/instagram/posts', { body: params }, options);
  }

  /**
   * Popular Instagram media for one hashtag.
   *
   * Popular media for one hashtag. An empty page is not charged.
   *
   * Credits: 3 per page (an empty answer and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/instagram-hashtag
   */
  hashtag(
    params: T.InstagramHashtagRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/instagram/hashtag', { body: params }, options);
  }

  /**
   * Instagram media filed under one location.
   *
   * Media filed under one location id. No coordinates are returned. An empty page is not charged.
   *
   * Credits: 3 per page (an empty answer and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/instagram-location
   */
  location(
    params: T.InstagramLocationRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/instagram/location', { body: params }, options);
  }

  /**
   * Comments on one Instagram post.
   *
   * One page of comments on a public post: text, author, likes and reply counts. An empty page is
   * not charged.
   *
   * Credits: 3 per page (a post without comments and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/instagram-comments
   */
  comments(
    params: T.InstagramCommentsRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/instagram/comments', { body: params }, options);
  }

  /**
   * One Instagram post or reel.
   *
   * One public post or reel by shortcode or link: caption, type (photo, carousel, video, reel),
   * posting time, like and comment counts, video views and duration, every image or video in a
   * carousel, the owner (username, verified, followers), the tagged location and a reel's music. A
   * missing or private post is a 404 and is not charged.
   *
   * Credits: 2 (a missing or private post and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/instagram-post
   */
  post(
    params: T.InstagramPostRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/instagram/post', { body: params }, options);
  }
}

/** Kick.com: https://scrapercompany.com/apis */
export class Kick {
  constructor(private readonly client: Transport) {}

  /**
   * Read a Kick.com creator channel profile and live status.
   *
   * Fetch Kick.com channel followers, verification, bio, social handles, and current livestream
   * status.
   *
   * Credits: 2 (an unknown channel and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/kick-channel
   */
  channel(
    params: T.KickChannelRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/kick/channel', { body: params }, options);
  }

  /**
   * Read top or recent clips for a Kick.com channel.
   *
   * Fetch top or recent clips for a Kick.com channel sorted by views or date.
   *
   * Credits: 2 per call of up to 50 clips (no clips, an unknown channel and failed requests are
   * free)
   *
   * @see https://scrapercompany.com/docs/reference/kick-clips
   */
  clips(params: T.KickClipsRequest, options?: RequestOptions): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/kick/clips', { body: params }, options);
  }

  /**
   * List top live Kick.com streams sorted by live viewer count.
   *
   * Browse active Kick.com livestreams by language and optional category sorted by live viewer
   * count.
   *
   * Credits: 2 per page of up to 50 livestreams (an empty page and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/kick-livestreams
   */
  livestreams(
    params?: T.KickLivestreamsRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/kick/livestreams', { body: params ?? {} }, options);
  }
}

/** Letterboxd: https://scrapercompany.com/apis */
export class Letterboxd {
  constructor(private readonly client: Transport) {}

  /**
   * Search Letterboxd films by title keyword.
   *
   * Search Letterboxd movies by title keyword with release years, directors, slugs, and URLs.
   *
   * Credits: 2 per page of up to 50 films (an empty page and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/letterboxd-search
   */
  search(
    params: T.LetterboxdSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/letterboxd/search', { body: params }, options);
  }

  /**
   * Read full Letterboxd film metadata, ratings, cast, and IMDb/TMDB links.
   *
   * Fetch complete Letterboxd movie profile: rating, rating/review counts, runtime, genres,
   * directors, cast, studios, and synopsis.
   *
   * Credits: 2 (an unknown film and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/letterboxd-film
   */
  film(
    params: T.LetterboxdFilmRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/letterboxd/film', { body: params }, options);
  }
}

/** Linktree: https://scrapercompany.com/apis */
export class Linktree {
  constructor(private readonly client: Transport) {}

  /**
   * Read a public Linktree creator profile, links, socials, and emails.
   *
   * Extract all published links, social accounts, bio, verification badge, and emails from a
   * public linktr.ee profile.
   *
   * Credits: 2 (an unknown profile and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/linktree-profile
   */
  profile(
    params: T.LinktreeProfileRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/linktree/profile', { body: params }, options);
  }
}

/** Pexels: https://scrapercompany.com/apis */
export class Pexels {
  constructor(private readonly client: Transport) {}

  /**
   * Search Pexels free stock photos.
   *
   * Search Pexels stock photos with orientation, size, and hex color filters.
   *
   * Credits: 2 per page (an empty page and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/pexels-photos
   */
  photos(
    params: T.PexelsPhotosRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/pexels/photos', { body: params }, options);
  }

  /**
   * Search Pexels free stock videos.
   *
   * Search Pexels stock videos with MP4 stream URLs, thumbnails, duration, FPS, and photographer
   * metadata.
   *
   * Credits: 2 per page (an empty page and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/pexels-videos
   */
  videos(
    params: T.PexelsVideosRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/pexels/videos', { body: params }, options);
  }
}

/** Pinterest: https://scrapercompany.com/apis */
export class Pinterest {
  constructor(private readonly client: Transport) {}

  /**
   * Search Pinterest pins by keyword with cursor pagination.
   *
   * Search Pinterest pins by keyword, returning images, domains, outbound links, pinner, board,
   * and next bookmark.
   *
   * Credits: 2 per page of up to 50 pins (an empty page and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/pinterest-search
   */
  search(
    params: T.PinterestSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/pinterest/search', { body: params }, options);
  }

  /**
   * Read one Pinterest pin in full by ID or URL.
   *
   * Fetch full details for one Pinterest pin from its numeric ID or URL.
   *
   * Credits: 2 (an unknown pin and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/pinterest-pin
   */
  pin(params: T.PinterestPinRequest, options?: RequestOptions): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/pinterest/pin', { body: params }, options);
  }

  /**
   * Read a public Pinterest user profile.
   *
   * Fetch a public Pinterest user profile: full name, bio, website, follower/pin/board counts, and
   * monthly views.
   *
   * Credits: 2 (an unknown user and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/pinterest-profile
   */
  profile(
    params: T.PinterestProfileRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/pinterest/profile', { body: params }, options);
  }

  /**
   * List pins published by a Pinterest user.
   *
   * Fetch cursor-paginated pins published by a Pinterest username or profile URL.
   *
   * Credits: 2 per page of up to 50 pins (an empty page, an unknown user and failed requests are
   * free)
   *
   * @see https://scrapercompany.com/docs/reference/pinterest-user-pins
   */
  userPins(
    params: T.PinterestUserPinsRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/pinterest/user-pins', { body: params }, options);
  }
}

/** Apple Podcasts: https://scrapercompany.com/apis */
export class Podcasts {
  constructor(private readonly client: Transport) {}

  /**
   * Search Apple Podcasts shows and retrieve RSS feed URLs.
   *
   * Search Apple Podcasts shows by keyword and country with publisher name, RSS feed URL, genres,
   * and episode counts.
   *
   * Credits: 2 per call of up to 100 podcasts (no match and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/podcasts-search
   */
  search(
    params: T.PodcastsSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/podcasts/search', { body: params }, options);
  }

  /**
   * Look up an Apple Podcasts show and its recent episodes by podcast ID.
   *
   * Fetch an Apple Podcasts show profile, RSS feed URL, and recent episodes with audio links by
   * podcast ID.
   *
   * Credits: 2 (an unknown podcast and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/podcasts-lookup
   */
  lookup(
    params: T.PodcastsLookupRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/podcasts/lookup', { body: params }, options);
  }
}

/** Snapchat: https://scrapercompany.com/apis */
export class Snapchat {
  constructor(private readonly client: Transport) {}

  /**
   * Fetch a public Snapchat creator or brand profile.
   *
   * Fetch public Snapchat profile metadata (followers, bio, category, location, website,
   * verified).
   *
   * Credits: 2 (an unknown or private profile and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/snapchat-profile
   */
  profile(
    params: T.SnapchatProfileRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/snapchat/profile', { body: params }, options);
  }

  /**
   * Fetch public Snapchat Spotlight highlights for a creator.
   *
   * Fetch public Snapchat Spotlight highlights (thumbnails, media URLs, snap counts) and profile
   * metadata.
   *
   * Credits: 2 per creator (free when neither the profile nor a highlight is found, and when the
   * request fails)
   *
   * @see https://scrapercompany.com/docs/reference/snapchat-spotlight
   */
  spotlight(
    params: T.SnapchatSpotlightRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/snapchat/spotlight', { body: params }, options);
  }
}

/** SoundCloud: https://scrapercompany.com/apis */
export class Soundcloud {
  constructor(private readonly client: Transport) {}

  /**
   * Fetch a SoundCloud artist or creator profile.
   *
   * Fetch SoundCloud creator profile (followers, track count, likes, city, verified, avatar).
   *
   * Credits: 2 (an unknown creator and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/soundcloud-user
   */
  user(
    params: T.SoundCloudUserRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/soundcloud/user', { body: params }, options);
  }

  /**
   * Fetch SoundCloud track metadata and play/like/repost stats.
   *
   * Fetch SoundCloud track playback count, likes, reposts, comments, genre, duration and artwork.
   *
   * Credits: 2 (an unknown track and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/soundcloud-track
   */
  track(
    params: T.SoundCloudTrackRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/soundcloud/track', { body: params }, options);
  }
}

/** Spotify: https://scrapercompany.com/apis */
export class Spotify {
  constructor(private readonly client: Transport) {}

  /**
   * Fetch Spotify artist metadata and top tracks.
   *
   * Fetch Spotify artist profile and top 10 tracks by artist ID, URI or URL.
   *
   * Credits: 2 (an unknown artist and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/spotify-artist
   */
  artist(
    params: T.SpotifyArtistRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/spotify/artist', { body: params }, options);
  }

  /**
   * Fetch Spotify track metadata, artists, release date and preview URL.
   *
   * Fetch Spotify track metadata by track ID, URI or URL.
   *
   * Credits: 2 (an unknown track and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/spotify-track
   */
  track(
    params: T.SpotifyTrackRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/spotify/track', { body: params }, options);
  }

  /**
   * Fetch Spotify album metadata and full tracklist.
   *
   * Fetch Spotify album metadata, release date and complete tracklist by album ID, URI or URL.
   *
   * Credits: 2 (an unknown album and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/spotify-album
   */
  album(
    params: T.SpotifyAlbumRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/spotify/album', { body: params }, options);
  }

  /**
   * Fetch Spotify playlist metadata and tracklist.
   *
   * Fetch Spotify playlist curator, cover art and tracks by playlist ID, URI or URL.
   *
   * Credits: 2 (an unknown playlist and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/spotify-playlist
   */
  playlist(
    params: T.SpotifyPlaylistRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/spotify/playlist', { body: params }, options);
  }
}

/** Steam: https://scrapercompany.com/apis */
export class Steam {
  constructor(private readonly client: Transport) {}

  /**
   * Search Steam games and software with prices, discounts, and review scores.
   *
   * Search the Steam Store catalog with sorting, country pricing, discounts, platforms, and review
   * summaries.
   *
   * Credits: 2 per page of up to 50 apps (an empty page and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/steam-search
   */
  search(
    params: T.SteamSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/steam/search', { body: params }, options);
  }

  /**
   * Read full Steam game details, pricing, Metacritic, and live player count.
   *
   * Fetch full Steam app metadata: developers, publishers, price/discount, genres, Metacritic, DLC
   * count, and live concurrent players.
   *
   * Credits: 2 (an unknown app and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/steam-app
   */
  app(params: T.SteamAppRequest, options?: RequestOptions): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/steam/app', { body: params }, options);
  }

  /**
   * Read Steam Community player reviews for a game.
   *
   * Fetch paginated Steam user reviews with recommendation verdict, hours played, helpful/funny
   * votes, and text.
   *
   * Credits: 2 per page of up to 20 reviews (an empty page, an unknown app and failed requests are
   * free)
   *
   * @see https://scrapercompany.com/docs/reference/steam-reviews
   */
  reviews(
    params: T.SteamReviewsRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/steam/reviews', { body: params }, options);
  }
}

/** Substack: https://scrapercompany.com/apis */
export class Substack {
  constructor(private readonly client: Transport) {}

  /**
   * Search Substack publications by keyword.
   *
   * Search Substack publications by keyword with author, custom domain, and ranking info.
   *
   * Credits: 2 per page (no matches and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/substack-search
   */
  search(
    params: T.SubstackSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/substack/search', { body: params }, options);
  }

  /**
   * List posts from a Substack publication or custom domain.
   *
   * List archive posts for a Substack handle (``lenny``) or custom domain
   * (``lennysnewsletter.com``).
   *
   * Credits: 2 per page of up to 50 posts (an empty page, an unknown publication and failed
   * requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/substack-posts
   */
  posts(
    params: T.SubstackPostsRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/substack/posts', { body: params }, options);
  }

  /**
   * Read one Substack article in full (HTML and plain text).
   *
   * Fetch a single Substack article by full URL or ``(publication, slug)``.
   *
   * Credits: 2 (an unknown post and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/substack-post
   */
  post(
    params?: T.SubstackPostRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/substack/post', { body: params ?? {} }, options);
  }

  /**
   * Read discussion comments on a Substack post.
   *
   * Fetch public discussion comments on a Substack post.
   *
   * Credits: 2 per post (a post with no comments and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/substack-comments
   */
  comments(
    params: T.SubstackCommentsRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/substack/comments', { body: params }, options);
  }
}

/** Telegram: https://scrapercompany.com/apis */
export class Telegram {
  constructor(private readonly client: Transport) {}

  /**
   * Read a public Telegram channel's info and paginated messages.
   *
   * Fetch public channel metadata and one page of up to 20 posts from ``t.me/s/<channel>``.
   *
   * Pass a channel handle (``durov`` or ``@durov``) or URL
   * (``https://t.me/durov``). Paginate older posts with ``before`` using the
   * ``next_before`` ID from the previous response, or filter messages inside
   * the channel with ``query``. Empty pages are not billed.
   *
   * Credits: 2 per page of up to 20 posts (an empty page, an unknown channel and failed requests
   * are free)
   *
   * @see https://scrapercompany.com/docs/reference/telegram-channel
   */
  channel(
    params: T.TelegramChannelRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/telegram/channel', { body: params }, options);
  }

  /**
   * Read one public Telegram channel post by URL or channel + ID.
   *
   * Fetch one public Telegram post with text, HTML, views, media URLs, links, and reply info.
   *
   * Credits: 2 (an unknown post and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/telegram-post
   */
  post(
    params?: T.TelegramPostRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/telegram/post', { body: params ?? {} }, options);
  }
}

/** Meta Threads: https://scrapercompany.com/apis */
export class Threads {
  constructor(private readonly client: Transport) {}

  /**
   * Fetch a public Meta Threads profile and recent posts.
   *
   * Fetch public Meta Threads profile metadata (followers, bio, verified, links) and recent thread
   * posts.
   *
   * Credits: 2 per profile (an unknown or private profile and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/threads-profile
   */
  profile(
    params: T.ThreadsProfileRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/threads/profile', { body: params }, options);
  }

  /**
   * Fetch a public Meta Threads post and its visible replies.
   *
   * Fetch a public Meta Threads post (text, likes, replies, reposts) and visible public replies by
   * URL.
   *
   * Credits: 2 per post with its visible direct replies (a missing post returns `post: null` and
   * is free, as are failed requests)
   *
   * @see https://scrapercompany.com/docs/reference/threads-post
   */
  post(params: T.ThreadsPostRequest, options?: RequestOptions): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/threads/post', { body: params }, options);
  }
}

/** TikTok: https://scrapercompany.com/apis */
export class Tiktok {
  constructor(private readonly client: Transport) {}

  /**
   * One TikTok video's metadata, counts and media.
   *
   * One public TikTok video.
   *
   * Returns the description, create time, media URLs with width, height and duration, covers,
   * play, like, comment and share counts, hashtags, and the author and music. A missing video is a
   * 404. A temporary failure is a 503 with Retry-After.
   *
   * Credits: 2 (failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/tiktok-video
   */
  video(
    params: T.TikTokVideoRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/tiktok/video', { body: params }, options);
  }

  /**
   * One TikTok profile and its recent videos.
   *
   * A profile's public fields and recent videos.
   *
   * Returns the unique id, nickname, signature, verification, avatar and
   * follower, following, heart and video counts. A missing profile is a
   * 404. A temporary failure is a 503 with Retry-After.
   *
   * Credits: 3 held, usually 2 charged; a missing account and failed requests are free
   *
   * @see https://scrapercompany.com/docs/reference/tiktok-profile
   */
  profile(
    params: T.TikTokProfileRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/tiktok/profile', { body: params }, options);
  }

  /**
   * TikTok search results for a query.
   *
   * Videos for a TikTok search, and users when TikTok returns any.
   *
   * Slower than the video and profile routes. An empty result is returned and not billed. A
   * temporary failure is a 503 with Retry-After. A bad query is a 422.
   *
   * Credits: 3 (an empty answer and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/tiktok-search
   */
  search(
    params: T.TikTokSearchRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/tiktok/search', { body: params }, options);
  }

  /**
   * One hashtag's header and recent videos.
   *
   * A hashtag's header (title, description, video and view counts) and its recent videos. An
   * answer with no videos is not billed. A temporary failure is a 503 with Retry-After.
   *
   * Credits: 3 (a hashtag with no videos, a missing one and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/tiktok-hashtag
   */
  hashtag(
    params: T.TikTokHashtagRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/tiktok/hashtag', { body: params }, options);
  }

  /**
   * One TikTok video's comments.
   *
   * A video's top-level comments (text, author, likes, replies, pinned and creator flags). Pass
   * `cursor` from a previous answer to paginate. An empty list is returned and not billed. A
   * missing video is a 404. A temporary failure is a 503 with Retry-After.
   *
   * Credits: 3 (no comments, a missing video and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/tiktok-comments
   */
  comments(
    params: T.TikTokCommentsRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/tiktok/comments', { body: params }, options);
  }

  /**
   * Posts using one TikTok sound.
   *
   * Posts using one sound, with the sound's own metadata.
   *
   * An empty list is returned and not billed. A missing sound is a 404. A temporary failure is a
   * 503 with Retry-After.
   *
   * Credits: 3 per page (an empty list, an unknown sound and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/tiktok-music
   */
  music(
    params: T.TikTokMusicRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/tiktok/music', { body: params }, options);
  }

  /**
   * Posts filed under one TikTok place.
   *
   * Posts filed under one place tag. The answer carries no coordinates: the place is the input,
   * echoed in `location.place`.
   *
   * An empty list is returned and not billed.
   *
   * Credits: 3 per page (an empty list and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/tiktok-location
   */
  location(
    params: T.TikTokLocationRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/tiktok/location', { body: params }, options);
  }

  /**
   * One page of a TikTok profile's followers or following.
   *
   * One page of a public account's `followers` or `following` list.
   *
   * Each user carries reach counts. A private or missing profile is a 404/422 as the profile route
   * maps it. An empty list is not billed.
   *
   * Credits: 3 per page (an empty list and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/tiktok-users
   */
  users(
    params: T.TikTokUsersRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/tiktok/users', { body: params }, options);
  }
}

/** Truth Social: https://scrapercompany.com/apis */
export class TruthSocial {
  constructor(private readonly client: Transport) {}

  /**
   * Fetch a public Truth Social user profile.
   *
   * Fetch public Truth Social profile metadata (followers, following, statuses, verified, bio).
   *
   * Credits: 2 (an unknown account and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/truthsocial-profile
   */
  profile(
    params: T.TruthSocialProfileRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/truthsocial/profile', { body: params }, options);
  }

  /**
   * Fetch public posts (Truths) from a Truth Social user timeline.
   *
   * Fetch Truth Social user posts with likes, retruths, replies, media and cursor pagination.
   *
   * Credits: 2 per page of up to 40 posts (an empty page and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/truthsocial-posts
   */
  posts(
    params: T.TruthSocialPostsRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/truthsocial/posts', { body: params }, options);
  }

  /**
   * Fetch a single Truth Social post by ID or URL.
   *
   * Fetch text, likes, retruths, replies and media attachments for a Truth Social post.
   *
   * Credits: 2 (an unknown post and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/truthsocial-post
   */
  post(
    params: T.TruthSocialPostRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/truthsocial/post', { body: params }, options);
  }
}

/** Twitch: https://scrapercompany.com/apis */
export class Twitch {
  constructor(private readonly client: Transport) {}

  /**
   * List top live Twitch games and categories.
   *
   * Fetch cursor-paginated top live games and categories on Twitch with viewer and broadcaster
   * counts.
   *
   * Credits: 2 per page of up to 100 games (an empty page and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/twitch-games
   */
  games(
    params?: T.TwitchGamesRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/twitch/games', { body: params ?? {} }, options);
  }

  /**
   * List live Twitch streams globally or by game.
   *
   * Fetch cursor-paginated live Twitch streams globally or filtered by game name and language.
   *
   * Credits: 2 per page of up to 100 streams (an empty page, an unknown game and failed requests
   * are free)
   *
   * @see https://scrapercompany.com/docs/reference/twitch-streams
   */
  streams(
    params?: T.TwitchStreamsRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/twitch/streams', { body: params ?? {} }, options);
  }

  /**
   * Read a Twitch channel profile and live status.
   *
   * Fetch a Twitch channel's followers, bio, partner/affiliate status, live stream info, and last
   * broadcast.
   *
   * Credits: 2 (an unknown channel and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/twitch-channel
   */
  channel(
    params: T.TwitchChannelRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/twitch/channel', { body: params }, options);
  }

  /**
   * List top clips for a Twitch channel.
   *
   * Fetch top clips for a Twitch channel filtered by period (LAST_DAY, LAST_WEEK, LAST_MONTH,
   * ALL_TIME).
   *
   * Credits: 2 per call of up to 100 clips (no clips, an unknown channel and failed requests are
   * free)
   *
   * @see https://scrapercompany.com/docs/reference/twitch-clips
   */
  clips(
    params: T.TwitchClipsRequest,
    options?: RequestOptions,
  ): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/twitch/clips', { body: params }, options);
  }
}

/** X: https://scrapercompany.com/apis */
export class X {
  constructor(private readonly client: Transport) {}

  /**
   * One public X profile.
   *
   * One public X profile: name, bio, exact follower/following/tweet counts, verification, avatar
   * and banner. A missing or suspended account is a 404.
   *
   * Credits: 2 per profile (an unknown or suspended account and failed requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/x-user
   */
  user(params: T.XUserRequest, options?: RequestOptions): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/x/user', { body: params }, options);
  }

  /**
   * One page of a public X account's tweets.
   *
   * One page of an account's tweets, newest first, each with its
   * author and exact like/retweet/reply/view counts. Page with
   * `next_cursor`. An empty page is not charged.
   *
   * Credits: 2 to 15 per page of tweets, depending on how the page was answered;
   * `x-credits-charged` shows what a call cost (an empty page, an unknown account and failed
   * requests are free)
   *
   * @see https://scrapercompany.com/docs/reference/x-tweets
   */
  tweets(params: T.XTweetsRequest, options?: RequestOptions): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/x/tweets', { body: params }, options);
  }
}

/** Zalo: https://scrapercompany.com/apis */
export class Zalo {
  constructor(private readonly client: Transport) {}

  /**
   * One public Zalo Official Account by URL, OA id or slug.
   *
   * One public Zalo Official Account (OA), read logged out.
   *
   * Give a zalo.me OA URL, a numeric OA id or an OA slug. A public OA answers status "public" with
   * its OA id, name, verified flag, category, description, avatar, QR image, and the address and
   * working hours it publishes. Personal profiles, group invites and unknown targets redirect Zalo
   * to its login wall and answer status "login_required" with no profile fields: private
   * conversations, contacts and group rosters need a logged-in account and are never scraped. Only
   * a public record is charged.
   *
   * Credits: 2 for a public account (a login-walled or unknown target and failed requests are
   * free)
   *
   * @see https://scrapercompany.com/docs/reference/zalo-oa
   */
  oa(params: T.ZaloOaRequest, options?: RequestOptions): Promise<ApiResponse<T.JsonObject>> {
    return this.client.request<T.JsonObject>('POST', '/v1/zalo/oa', { body: params }, options);
  }
}
