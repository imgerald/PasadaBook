# PasadaBook

A daily earnings logbook for tricycle drivers, for both boundary renters and unit owners.

## Run

Open this folder in VS Code and use the Live Server extension on `public/index.html`.

## Test

    npm test

## Structure (MVC)

- `public/js/models`: saves and loads records (localStorage for now)
- `public/js/views`: builds the screens
- `public/js/controllers`: handles taps and connects models to views
- `public/js/lib`: pure functions for calculations, validation and formatting
