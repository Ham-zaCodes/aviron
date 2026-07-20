@echo off
echo 🚀 Testing Aviron E-commerce Setup...

echo 📦 Starting development server...
start /B npm run dev

echo Waiting for server to start...
timeout /t 10 /nobreak > nul

echo 🔧 Setting up database with sample data...
curl -X POST http://localhost:3000/api/setup

echo.
echo 👥 Checking users in database...
curl http://localhost:3000/api/check-users

echo.
echo 📦 Checking products...
curl http://localhost:3000/api/products

echo.
echo ✅ Setup complete! Test accounts:
echo    Customer: test@test.com / 123456
echo    Admin: admin@test.com / admin123
echo.
echo 🌐 Access URLs:
echo    Store: http://localhost:3000
echo    Login: http://localhost:3000/login
echo    Admin: http://localhost:3000/admin/dashboard

pause