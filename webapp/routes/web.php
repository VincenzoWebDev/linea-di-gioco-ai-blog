<?php

use App\Http\Controllers\Blog\ArticleController;
use App\Http\Controllers\Blog\HomeController;
use App\Http\Controllers\CookieConsentController;
use App\Http\Controllers\CourseController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\RobotsController;
use App\Http\Controllers\SitemapController;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| Web Routes
|--------------------------------------------------------------------------
|
| Here is where you can register web routes for your application. These
| routes are loaded by the RouteServiceProvider within a group which
| contains the "web" middleware group. Now create something great!
|
*/

Route::get('/', [HomeController::class, 'index'])->name('home');
Route::get('/newsletter', [HomeController::class, 'newsletter'])->name('newsletter');
Route::get('/contatti', [HomeController::class, 'contact'])->name('contact');
Route::get('/chi-siamo', [HomeController::class, 'about'])->name('about');
Route::get('/robots.txt', RobotsController::class)->name('robots');
Route::get('/sitemap.xml', [SitemapController::class, 'index'])->name('sitemap');
Route::get('/sitemap-pages.xml', [SitemapController::class, 'pages'])->name('sitemap.pages');
Route::get('/sitemap-posts.xml', [SitemapController::class, 'posts'])->name('sitemap.posts');
Route::get('/news-sitemap.xml', [SitemapController::class, 'news'])->name('sitemap.news');
Route::get('/privacy-policy', function () {
    return inertia('Legal/PrivacyPolicy');
})->name('privacy-policy');
Route::get('/cookie-policy', function () {
    return inertia('Legal/CookiePolicy');
})->name('cookie-policy');
Route::post('/cookie-consent', [CookieConsentController::class, 'store'])->name('cookie-consent');

Route::prefix('articoli')->name('blog.articles.')->group(function () {
    Route::get('/', [ArticleController::class, 'index'])->name('index');
    Route::get('/{slug}', function (string $slug) {
        $article = \App\Models\Article::query()
            ->where('status', 'published')
            ->where('slug', $slug)
            ->firstOrFail(['id', 'slug']);

        return redirect()->route('blog.articles.show', [
            'id' => $article->id,
            'slug' => $article->slug,
        ]);
    })->name('show.legacy');
    Route::get('/{id}/{slug}', [ArticleController::class, 'show'])->name('show');
});

Route::middleware('auth')->group(function () {
    Route::get('/course', [CourseController::class, 'index'])->name('course.show');
    Route::get('/course/lessons/{lesson}/video', [CourseController::class, 'video'])
        ->whereNumber('lesson')
        ->name('course.video');
    Route::post('/course/progress', [CourseController::class, 'storeProgress'])->name('course.progress');

    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

require __DIR__.'/admin.php';
require __DIR__.'/auth.php';
