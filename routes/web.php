<?php

use Illuminate\Support\Facades\Route;

/*
| Workspace modules. Each one is an empty Inertia page for now; later phases
| replace these lines with real controllers (see BUILD_PLAN.md).
*/
Route::middleware(['auth', 'verified'])->group(function () {
    // Command
    Route::inertia('/', 'Jarvis/Index')->name('home');
    Route::inertia('projects', 'Projects/Index')->name('projects.index');
    Route::inertia('brain', 'Brain/Index')->name('brain.index');
    Route::inertia('goals', 'Goals/Index')->name('goals.index');
    Route::inertia('chat', 'AiChat/Index')->name('chat.index');
    Route::inertia('team', 'AiTeam/Index')->name('team.index');

    // Content
    Route::inertia('content', 'Content/Index')->name('content.index');
    Route::inertia('proven', 'Proven/Index')->name('proven.index');
    Route::inertia('research', 'Research/Index')->name('research.index');
    Route::inertia('creators', 'Creators/Index')->name('creators.index');
    Route::inertia('approvals', 'Approvals/Index')->name('approvals.index');
    Route::inertia('posts', 'Posts/Index')->name('posts.index');
    Route::inertia('emails', 'Emails/Index')->name('emails.index');
    Route::inertia('graphics', 'Graphics/Index')->name('graphics.index');

    // System
    Route::inertia('access', 'Access/Index')->name('access.index');
    Route::inertia('playbook', 'Playbook/Index')->name('playbook.index');
    Route::inertia('settings', 'Settings/Index')->name('settings.index');
});

require __DIR__.'/account.php';
