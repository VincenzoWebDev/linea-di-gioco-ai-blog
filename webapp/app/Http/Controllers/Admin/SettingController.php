<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Setting;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class SettingController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(): Response
    {
        return Inertia::render('Admin/Settings', [
            'settings' => Setting::getAllSettings(),
        ]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(string $id): Response
    {
        return Inertia::render('Admin/Settings', [
            'settings' => Setting::getAllSettings(),
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id): RedirectResponse
    {
        $validated = $request->validate([
            'site_name' => 'required|string|max:255',
            'site_subtitle' => 'required|string|max:255',
            'footer_subtitle' => 'nullable|string|max:255',
            'footer_disclaimer' => 'nullable|string|max:1000',
            'footer_copyright' => 'nullable|string|max:255',
            'twitter_handle' => 'nullable|string|max:255',
            'telegram_link' => 'nullable|string|max:255',
            'linkedin_link' => 'nullable|string|max:255',
        ]);

        foreach ($validated as $key => $value) {
            $group = 'general';
            if (in_array($key, ['twitter_handle', 'telegram_link', 'linkedin_link'])) {
                $group = 'social';
            } elseif (in_array($key, ['footer_subtitle', 'footer_disclaimer', 'footer_copyright'])) {
                $group = 'footer';
            }

            $type = in_array($key, ['footer_disclaimer']) ? 'textarea' : 'text';

            // If value is null, save it as empty string so it doesn't fallback to default next time (except for social networks where we want them truly empty/invisible).
            // Actually, for social networks, empty string is perfect because we can check if they are set and not empty in frontend.
            Setting::set($key, $value ?? '', $group, $type);
        }

        return redirect()->route('admin.settings.index')
            ->with('success', 'Impostazioni aggiornate con successo!');
    }
}
