@echo off
echo Building Tailwind CSS for production...

REM Create dist directory if it doesn't exist
if not exist "dist" mkdir dist

REM Build Tailwind CSS (this assumes tailwindcss is installed globally)
npx tailwindcss -i ./src/input.css -o ./dist/output.css --minify

echo Build complete! Check dist/output.css
pause
