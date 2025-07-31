git pull
npm install -f
npm run build:prod
rm -rf /var/www/sosac/*
sudo cp -r dist/* /var/www/sosac/