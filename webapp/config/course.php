<?php

return [
    'id' => env('COURSE_ID', 'course-001'),

    'title' => env('COURSE_TITLE', 'Corso privato'),

    'storage_path' => env('COURSE_STORAGE_PATH', 'course-videos'),

    'internal_uri_prefix' => env('COURSE_INTERNAL_URI_PREFIX', '/_protected_course_videos/'),

    'local_direct_serve' => (bool) env('COURSE_LOCAL_DIRECT_SERVE', env('APP_ENV') === 'local'),

    'completion_threshold_seconds' => (int) env('COURSE_COMPLETION_THRESHOLD_SECONDS', 5),

    'save_interval_seconds' => (int) env('COURSE_SAVE_INTERVAL_SECONDS', 10),

    'auto_discover_lessons' => (bool) env('COURSE_AUTO_DISCOVER_LESSONS', true),

    'video_extensions' => ['mp4', 'm4v', 'webm', 'mov', 'mkv'],

    'lessons' => [],
];
