<?php

/**
 * Local settings - NOT committed to Git.
 * Contains sensitive credentials.
 */

$databases['default']['default'] = array (
  'database' => 'iml2026',
  'username' => 'alexander',
  'password' => 'alex.2026',
  'prefix' => '',
  'host' => 'localhost',
  'port' => '3306',
  'isolation_level' => 'READ COMMITTED',
  'driver' => 'mysql',
  'namespace' => 'Drupal\\mysql\\Driver\\Database\\mysql',
  'autoload' => 'core/modules/mysql/src/Driver/Database/mysql/',
);

$settings['hash_salt'] = 'gjpTW_AyonWEh6hFI4hdaSrZENfhnK06IHhiCyMSAbDTJ0CIq7PxxVYc5oOQXysvKlZBZGYq4Q';
