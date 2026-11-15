<?php

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Spatie\Activitylog\Models\Activity;
use Spatie\Permission\Models\Role;

uses(RefreshDatabase::class);

test('users can be given roles', function () {
    Role::create(['name' => 'admin']);
    $user = User::factory()->create();

    $user->assignRole('admin');

    expect($user->fresh()->hasRole('admin'))->toBeTrue();
});

test('activity can be logged against a user', function () {
    $user = User::factory()->create();

    activity()->causedBy($user)->performedOn($user)->log('signed in');

    $entry = Activity::query()->latest('id')->first();

    expect($entry)->not->toBeNull()
        ->and($entry->description)->toBe('signed in')
        ->and($entry->causer_id)->toBe($user->id);
});
