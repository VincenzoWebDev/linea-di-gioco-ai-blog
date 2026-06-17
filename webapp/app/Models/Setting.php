<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Schema;

class Setting extends Model
{
    /**
     * The attributes that are mass assignable.
     *
     * @var array<int, string>
     */
    protected $fillable = [
        'key',
        'value',
        'group',
        'type',
    ];

    /**
     * Get a setting value, with caching.
     *
     * @param string $key
     * @param mixed $default
     * @return mixed
     */
    public static function getValue(string $key, $default = null)
    {
        $settings = self::getAllSettings();
        return $settings[$key] ?? $default;
    }

    /**
     * Get all settings from cache or database, merged with default fallback values.
     *
     * @return array<string, mixed>
     */
    public static function getAllSettings(): array
    {
        $defaults = [
            'site_name' => 'Linea di gioco',
            'site_subtitle' => 'Geopolitica',
            'footer_subtitle' => 'Osservatorio geopolitico e strategico.',
            'footer_disclaimer' => 'Le notizie riportate sono rielaborazioni e sintesi basate su fonti pubbliche e testate giornalistiche esterne.',
            'footer_copyright' => 'Linea di Gioco. Tutti i diritti riservati.',
            'twitter_handle' => '',
            'telegram_link' => '',
            'linkedin_link' => '',
        ];

        try {
            $dbSettings = Cache::rememberForever('app_settings', function () {
                if (!Schema::hasTable('settings')) {
                    return [];
                }
                return self::pluck('value', 'key')->toArray();
            });

            // Filter out null or unset keys to let them fallback, but keep empty strings if intentionally saved empty.
            // Actually, we want to override defaults with non-null values stored in DB.
            return array_merge($defaults, array_filter($dbSettings, function ($val) {
                return $val !== null;
            }));
        } catch (\Exception $e) {
            return $defaults;
        }
    }

    /**
     * Update or create a setting and clear cache.
     *
     * @param string $key
     * @param string|null $value
     * @param string $group
     * @param string $type
     * @return self
     */
    public static function set(string $key, ?string $value, string $group = 'general', string $type = 'text'): self
    {
        $setting = self::updateOrCreate(
            ['key' => $key],
            ['value' => $value, 'group' => $group, 'type' => $type]
        );

        self::clearCache();

        return $setting;
    }

    /**
     * Clear settings cache.
     *
     * @return void
     */
    public static function clearCache(): void
    {
        Cache::forget('app_settings');
    }
}
