<?php

namespace App\Providers;

use Carbon\CarbonImmutable;
use Illuminate\Foundation\DevCommands;
use Illuminate\Support\Facades\Date;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\ServiceProvider;
use Illuminate\Validation\Rules\Password;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        //
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        $this->configureDefaults();
        $this->configureDevCommands();
    }

    /**
     * Processes started by `php artisan dev` (and `composer run dev`).
     *
     * Uses the PHP binary that launched Artisan instead of whatever `php` is on
     * PATH, so a machine with several PHP versions installed still runs 8.3.
     */
    protected function configureDevCommands(): void
    {
        $php = PHP_BINARY;

        DevCommands::register("{$php} artisan serve", 'server');
        DevCommands::register("{$php} artisan queue:listen --tries=1 --timeout=0", 'queue');
        DevCommands::register("{$php} artisan reverb:start", 'reverb');

        // Optional local Redis (e.g. Laragon's binary when XAMPP serves the app).
        if ($redisServer = config('services.dev.redis_server')) {
            DevCommands::register("{$redisServer} --port 6379", 'redis');
        }

        /** @var list<string> $except */
        $except = config('services.dev.except', []);

        if (function_exists('pcntl_fork')) {
            // Linux/macOS: Horizon replaces queue:listen (Horizon registers itself).
            DevCommands::register("{$php} artisan horizon", 'horizon');
        } else {
            // Windows has no pcntl, so Horizon cannot run; use queue:listen instead.
            $except[] = 'horizon';
        }

        if ($except !== []) {
            DevCommands::except(...array_unique($except));
        }
    }

    /**
     * Configure default behaviors for production-ready applications.
     */
    protected function configureDefaults(): void
    {
        Date::use(CarbonImmutable::class);

        DB::prohibitDestructiveCommands(
            app()->isProduction(),
        );

        Password::defaults(fn (): ?Password => app()->isProduction()
            ? Password::min(12)
                ->mixedCase()
                ->letters()
                ->numbers()
                ->symbols()
                ->uncompromised()
            : null,
        );
    }
}
