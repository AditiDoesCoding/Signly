@echo off
REM Signly Website Startup Script
REM Starts the development server with all 177 signs loaded

echo.
echo =========================================================================
echo   SIGNLY - Complete ASL Learning Website
echo =========================================================================
echo.
echo Starting development server...
echo.
echo DATASETS LOADED:
echo   - 26 ASL Alphabet (hardcoded)
echo   - 25 ASL Numbers (1-25)
echo   - 50 ASL Words (13 categories)
echo   - 46 Marathi Alphabet (10 vowels + 36 consonants)
echo   - 30 Marathi Words (9 categories)
echo.
echo TOTAL: 177 SIGNS READY TO DISPLAY
echo.
echo =========================================================================
echo.

npm run dev

pause
