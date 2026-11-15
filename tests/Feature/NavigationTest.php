<?php

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;

uses(RefreshDatabase::class);

dataset('modules', [
    'Jarvis' => ['home', 'Jarvis/Index'],
    'Projects' => ['projects.index', 'Projects/Index'],
    'Brain' => ['brain.index', 'Brain/Index'],
    'Goals' => ['goals.index', 'Goals/Index'],
    'AI Chat' => ['chat.index', 'AiChat/Index'],
    'AI Team' => ['team.index', 'AiTeam/Index'],
    'Content' => ['content.index', 'Content/Index'],
    'Proven' => ['proven.index', 'Proven/Index'],
    'Research' => ['research.index', 'Research/Index'],
    'Creators' => ['creators.index', 'Creators/Index'],
    'Approvals' => ['approvals.index', 'Approvals/Index'],
    'Posts' => ['posts.index', 'Posts/Index'],
    'Emails' => ['emails.index', 'Emails/Index'],
    'Graphics' => ['graphics.index', 'Graphics/Index'],
    'Access' => ['access.index', 'Access/Index'],
    'Playbook' => ['playbook.index', 'Playbook/Index'],
    'Settings' => ['settings.index', 'Settings/Index'],
]);

test('signed-in users can open every module page', function (string $route, string $component) {
    $this->actingAs(User::factory()->create())
        ->get(route($route))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page->component($component));
})->with('modules');

test('guests are redirected to login from every module page', function (string $route) {
    $this->get(route($route))->assertRedirect(route('login'));
})->with('modules');

test('unverified users are sent to verify their email', function () {
    $this->actingAs(User::factory()->unverified()->create())
        ->get(route('projects.index'))
        ->assertRedirect(route('verification.notice'));
});

test('account pages moved under /account', function () {
    expect(route('profile.edit', absolute: false))->toBe('/account/profile')
        ->and(route('security.edit', absolute: false))->toBe('/account/security')
        ->and(route('appearance.edit', absolute: false))->toBe('/account/appearance');
});
