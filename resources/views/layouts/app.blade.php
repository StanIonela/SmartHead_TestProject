<!DOCTYPE html>
<html lang="ru">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>@yield('title', 'Komek Ticket')</title>

        <link rel="icon" type="image/x-icon" href="{{ asset('favicon.ico') }}">

        <link rel="preconnect" href="https://fonts.googleapis.com">
        <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
        <link href="https://fonts.googleapis.com/css2?family=Roboto:wght@400;500;700&display=swap" rel="stylesheet">

        <link rel="stylesheet" href="{{ asset('css/style.css') }}?v=2">
        @vite(['resources/js/app.js'])
    </head>

    <body>
        <x-header />

        <x-filter />

        <main>
            @yield('content')
        </main>

        <x-cinema-info />

        <x-footer />

    </body>
</html>
