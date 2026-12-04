<?php

/**
 * This is file for all of your project's custom functions
 */

/**
 * Convert a YouTube or Vimeo URL into an autoplaying embed URL.
 * Unknown URLs are returned unchanged so any embeddable link still works.
 */
function bp_get_video_embed_url( $url ) {
    if ( ! $url ) {
        return '';
    }

    $patterns = [
        '~(?:youtube\.com/(?:watch\?(?:.*&)?v=|embed/|shorts/|live/)|youtu\.be/)([\w-]{11})~' => 'https://www.youtube-nocookie.com/embed/%s?autoplay=1&rel=0',
        '~vimeo\.com/(?:video/)?(\d+)~' => 'https://player.vimeo.com/video/%s?autoplay=1',
    ];

    foreach ( $patterns as $pattern => $embed ) {
        if ( preg_match( $pattern, $url, $matches ) ) {
            return sprintf( $embed, $matches[1] );
        }
    }

    return $url;
}
