@echo off
echo ============================================
echo   SmartStock ML Service - Запуск
echo ============================================
echo.

cd ml-service

echo Установка зависимостей...
pip install -r requirements.txt

echo.
echo Запуск ML сервиса на порту 8000...
echo API Documentation: http://localhost:8000/docs
echo.

uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload

pause
