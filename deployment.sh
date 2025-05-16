git pull
npm install -f
npm run build
rm -rf /var/www/lubaan-roots/*
sudo cp -r dist/* /var/www/lubaan-roots/