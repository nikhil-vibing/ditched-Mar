type TRatio = "thumbnail" | "square";

type TOptions = {
      ratio: TRatio;
      size: "sm" | "lg" | "xl" | "preview";
      format?: "webp" | "avif";
};

export class Asset {
      // TODO: move to env
      static image_cdn = import.meta.env.VITE_CDN || "https://placeholder.test";
      static video_cdn = import.meta.env.VITE_CDN || "https://placeholder.test";

      // ---------------------------------------------------------
      // URL GENERATORS
      // ---------------------------------------------------------

      static get_feed_thumbnail(file_key: string, feed_id: string, opts: TOptions) {
            const full_key = this.key_for_feed_thumbnail(feed_id, file_key);
            return this._file(full_key, opts).toString();
      }

      static get_member_avatar(file_key: string, member_id: string, opts: TOptions) {
            const full_key = this.key_for_avatar(member_id, file_key);
            return this._file(full_key, opts).toString();
      }

      static get_member_banner(file_key: string, member_id: string, opts: TOptions) {
            const full_key = this.key_for_banner(member_id, file_key);
            return this._file(full_key, opts).toString();
      }

      static get_content_thumbnail(file_key: string, feed_id: string, content_id: string, opts: TOptions) {
            const full_key = this.key_for_content_thumbnail(feed_id, content_id, file_key);
            return this._file(full_key, opts).toString();
      }

      static get_custom_app_icon(file_key: string, feed_id: string, opts: TOptions) {
            const full_key = this.key_for_custom_app_icon(feed_id, file_key);
            return this._file(full_key, opts).toString();
      }

      // Brand Icon
      static get_brand_icon(platform_id: string, icon_key?: string | null) {
            if (!platform_id || !icon_key) return null;

            const full_key = `${platform_id}/brand/icon/${icon_key}`;

            return this._file(full_key, { ratio: "square", size: "sm" }).toString();
      }

      // Favicon
      static get_favicon(platform_id: string, fav_key?: string | null) {
            if (!platform_id || !fav_key) return null;

            const full_key = `${platform_id}/brand/favicon/${fav_key}`;
            return this._file(full_key, { ratio: "square", size: "sm" }).toString();
      }

      // Message Attachment
      // Uses video_cdn (Raw Access) to support non-image files (PDFs, Zips, etc.)
      static get_message_attachment(key: string) {
            return new URL(key, this.video_cdn).toString();
      }

      static get_feed_intro_video(feed_id: string) {
            return new URL(this.key_for_intro_video(feed_id), this.video_cdn).toString();
      }

      static get_content_video(feed_id: string, content_id: string) {
            return new URL(this.key_for_feed_content_video(feed_id, content_id), this.video_cdn).toString();
      }

      static get_content_doc_url(feed_id: string, content_id: string, file_key: string) {
            return new URL(this.key_for_content_raw_file(feed_id, content_id, file_key), this.video_cdn).toString();
      }

      // ---------------------------------------------------------
      // KEY HELPERS
      // ---------------------------------------------------------

      static key_for_feed_thumbnail(feed_id: string, key: string) {
            return `feeds/${feed_id}/long_form/feed_thumbnail/${key}`;
      }

      static key_for_content_thumbnail(feed_id: string, content_id: string, key: string) {
            return `feeds/${feed_id}/long_form/contents/${content_id}/thumbnail/${key}`;
      }

      static key_for_avatar(member_id: string, key: string) {
            return `member/${member_id}/avatar/${key}`;
      }

      static key_for_banner(member_id: string, key: string) {
            return `member/${member_id}/banner/${key}`;
      }

      static key_for_intro_video(feed_id: string) {
            return `feeds/${feed_id}/long_form/intro_video_p/master.m3u8`;
      }

      static key_for_feed_content_video(feed_id: string, content_id: string) {
            return `feeds/${feed_id}/long_form/contents/${content_id}/video_p/master.m3u8`;
      }

      static key_for_content_raw_file(feed_id: string, content_id: string, key: string) {
            return `feeds/${feed_id}/long_form/contents/${content_id}/source/${key}`;
      }

      static key_for_custom_app_icon(feed_id: string, key: string) {
            return `feeds/${feed_id}/custom_app/icon/${key}`;
      }

      // ---------------------------------------------------------
      // INTERNAL HELPERS
      // ---------------------------------------------------------

      private static _file(key: string, opts: TOptions) {
            const url = new URL("file", this.image_cdn);
            const { height, width, format, blur } = this._image_dimensions(opts);

            url.searchParams.append("file_key", key);
            url.searchParams.append("height", encodeURIComponent(height));
            url.searchParams.append("width", encodeURIComponent(width));
            url.searchParams.append("format", encodeURIComponent(format));
            if (blur) url.searchParams.append("blur", "true");

            return url;
      }

      private static _image_dimensions(opts: TOptions) {
            let h = 0;
            let w = 0;
            let format = opts.format || "avif";
            let blur = false;

            if (opts.ratio === "thumbnail") {
                  switch (opts.size) {
                        case "sm":
                              w = 320;
                              h = 180;
                              break;
                        case "lg":
                              w = 1280;
                              h = 720;
                              break;
                        case "xl":
                              w = 1280;
                              h = 720;
                              break;
                        case "preview":
                              w = 32;
                              h = 18;
                              blur = true;
                              break;
                  }
            } else if (opts.ratio === "square") {
                  switch (opts.size) {
                        case "sm":
                              w = 64;
                              h = 64;
                              break;
                        case "lg":
                              w = 128;
                              h = 128;
                              break;
                        case "xl":
                              w = 256;
                              h = 256;
                              break;
                        case "preview":
                              w = 16;
                              h = 16;
                              blur = true;
                              break;
                  }
            }

            return { height: h, width: w, blur, format };
      }
}
