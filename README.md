# Secure Password Generator

A clean, responsive, and user-friendly password generator built with HTML, CSS, and vanilla JavaScript. 
This tool helps you generate cryptographically secure passwords and copy them with a single click.

## Features

- **Customizable Length**: Choose a password length between 8 and 20 characters using a simple slider.
- **Character Options**: Toggle uppercase, lowercase, numbers, and symbols to fit your security needs.
- **Cryptographically Secure**: Utilizes the `window.crypto` API (instead of standard `Math.random`) and a Fisher-Yates shuffle to ensure generated passwords are safe and truly random.
- **Strength Indicator**: Real-time feedback on your password's strength (Weak, Medium, Strong) with a dynamic color-coded progress bar.
- **One-Click Copy**: Easily copy your generated password to the clipboard with visual feedback.
- **Persistent Storage**: Automatically remembers the last password you generated using browser `localStorage` on subsequent visits.

## Technologies Used

- **HTML5**: For the structural layout and semantics.
- **CSS3**: For the modern, sleek, dark-themed UI (no external CSS frameworks were used).
- **Vanilla JavaScript**: For the core logic and interactivity (no external JS libraries were used).

## How to Use

1. Simply double-click the `index.html` file to open it in any modern web browser.
2. Use the slider to adjust the desired password length.
3. Check or uncheck the boxes to include or exclude specific character types (uppercase, lowercase, numbers, symbols).
4. Click the **Generate Password** button to create a new password based on your settings.
5. Click the copy icon (clipboard) next to the generated password to copy it to your clipboard.

## License

This project is open-source and free to use or modify.
