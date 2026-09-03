# AAHEFA Website Deployment Guide

This project is a static multi-page website for AAHEFA. It is not a full backend app, so you do not need a database or server-side code to run it.

The site is built with HTML, CSS, JavaScript, and Vite for local development and production build.

This guide will help you:
- run the website locally
- build the production files
- upload it to a real server
- connect it to a domain
- make it live on the internet

---

## 1) Before you start

You need these tools on your computer:

1. Node.js and npm
   - Download from: https://nodejs.org/
   - After install, open Terminal and run:

```bash
node -v
npm -v
```

If both commands work, you are good to go.

2. A server or hosting account
   - This can be a VPS, Ubuntu server, cPanel hosting, or any web host that supports static websites.

3. A domain name
   - Example: `yourwebsite.com`
   - You will point it to your server IP address.

---

## 2) Open the project

Open Terminal and go to the project folder:

```bash
cd /path/to/AAEFAA-Website-main
```

Example:

```bash
cd /home/kali/Desktop/AAEFAA-Website-main
```

---

## 3) Install the project dependencies

Run this command:

```bash
npm install
```

This installs Vite and other needed packages.

If the project already has `node_modules`, you can skip this step.

---

## 4) Run the site locally

To start the website in development mode:

```bash
npm run dev -- --host 0.0.0.0 --port 4173
```

Then open in your browser:

```text
http://localhost:4173
```

This mode is meant for development and live editing.

If you want to just preview the production version after building, use:

```bash
npm run build
npm run preview -- --host 0.0.0.0 --port 4173
```

---

## 5) Build the production version

When everything is ready for deployment, build the site:

```bash
npm run build
```

This creates a `dist` folder in the project root.

Inside the `dist` folder, you will find the generated website files, ready to upload to a server.

Important:
- The site is static, so no backend is required.
- The app is made of HTML pages in folders such as `Home`, `About Us`, `Programs`, `Contact`, etc.
- The build output is the real thing to deploy.

---

## 6) What to upload to the server

After building, upload the contents of the `dist` folder to your server.

For example, if you are using Linux server with Nginx:

```bash
sudo mkdir -p /var/www/aahefa/public_html
sudo rsync -avz --delete dist/ /var/www/aahefa/public_html/
```

If using cPanel or shared hosting:
- upload the `dist` folder contents to the website root folder
- usually this is something like `public_html` or `www`

Do not upload the source project folder unless you specifically want to keep the source code there too.

---

## 7) Set up the server

### Option A: Deploy with Nginx (recommended)

Install Nginx on Ubuntu:

```bash
sudo apt update
sudo apt install nginx -y
```

Create a config file:

```bash
sudo nano /etc/nginx/sites-available/aahefa
```

Add this:

```nginx
server {
    listen 80;
    server_name yourdomain.com www.yourdomain.com;

    root /var/www/aahefa/public_html;
    index index.html;

    location / {
        try_files $uri $uri/ =404;
    }
}
```

Then enable it:

```bash
sudo ln -s /etc/nginx/sites-available/aahefa /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

### Option B: Deploy with Apache

If your server uses Apache instead of Nginx, make sure the site root points to the uploaded folder and Apache serves static files.

Usually, the folder is:

```text
/var/www/html
```

Upload the built files there.

---

## 8) Connect the website to a real domain

This is the part where the site becomes real and fancy.

### Step 1: Point DNS to your server

In your domain provider (Namecheap, Cloudflare, GoDaddy, etc.):

Create an A record like this:

```text
Type: A
Name: @
Value: YOUR_SERVER_IP_ADDRESS
```

Also add a www record:

```text
Type: A
Name: www
Value: YOUR_SERVER_IP_ADDRESS
```

If your provider supports CNAME:

```text
Type: CNAME
Name: www
Value: yourdomain.com
```

### Step 2: Wait for DNS propagation

DNS can take a few minutes to a few hours.

You can test with:

```bash
ping yourdomain.com
```

or open the domain in a browser after a little while.

---

## 9) Add HTTPS (very important)

The website should use HTTPS.

A good option is Let’s Encrypt.

Install Certbot:

```bash
sudo apt install certbot python3-certbot-nginx -y
```

Then run:

```bash
sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com
```

This automatically sets up SSL and updates Nginx.

Now your website will be served as:

```text
https://yourdomain.com
```

---

## 10) Test the live website

Open your browser and visit:

```text
https://yourdomain.com
```

Check these things:
- homepage loads
- all pages open correctly
- navigation works
- images show
- social links work
- contact page works
- mobile view looks okay on phone size

If something is broken, check:
- Nginx config
- file permissions
- uploaded folder contents
- DNS records
- SSL certificate

---

## 11) Keep the site live after deployment

Since this is a static website, deployment is usually simple.

You do not need to keep a Node process running for the website itself after deployment.

The static files are served directly by Nginx or Apache.

If you want to rebuild later, you can do:

```bash
cd /path/to/project
npm install
npm run build
rsync -avz --delete dist/ /var/www/aahefa/public_html/
```

When you update content later, rebuild and upload again.

---

## 12) Quick start checklist

Use this short list when you are in a hurry:

```bash
cd /path/to/AAEFAA-Website-main
npm install
npm run dev -- --host 0.0.0.0 --port 4173
```

Then for production:

```bash
npm run build
sudo rsync -avz --delete dist/ /var/www/aahefa/public_html/
```

Then:
- set DNS
- install SSL
- test the live site

---

## 13) Common problems and fixes

### Problem: blank page or missing CSS
Cause: wrong files uploaded or wrong path in server root.
Fix:
- upload the full contents of the `dist` folder
- check the web root path
- confirm Nginx root points to the correct folder

### Problem: website loads but routes fail
Cause: server is not configured for static pages.
Fix:
- use `try_files $uri $uri/ =404;` or the equivalent for your server
- if using a SPA router, configure fallback rules properly

### Problem: site loads but domain does not work
Cause: DNS is not yet updated or not configured correctly.
Fix:
- check A records
- wait for propagation
- test with `nslookup` or `ping`

### Problem: HTTPS not working
Cause: certificate not created or domain not pointing correctly.
Fix:
- run Certbot again
- confirm domain resolves to the server IP

---

## 14) Recommended final setup

For a real production deployment, this is a strong setup:

- Ubuntu server
- Nginx
- Let’s Encrypt SSL
- Cloudflare DNS (optional but helpful)
- static files built from `dist`

This is simple, fast, and reliable for a static website.

---

## 15) Final thought

This project is easy to deploy because it is mostly static content, not a heavy app. You are not building a spaceship here — just a clean website that needs to be served correctly and pointed to the right domain.

If everything is done right, your site should load fast, look good, and be live for the whole world to admire.

So the mission is simple:
1. install dependencies
2. build the site
3. upload the output
4. connect the domain
5. enable HTTPS
6. celebrate like a developer who just made the internet say "yes" 😄

---

## 16) Commands in one place

```bash
# Install
npm install

# Local dev
npm run dev -- --host 0.0.0.0 --port 4173

# Production build
npm run build

# Local preview of production build
npm run preview -- --host 0.0.0.0 --port 4173
```

If you want, I can also create a server-ready Nginx config file and a one-click deployment script for this project. 🚀

---

Bonus joke for the road:

Why did the developer deploy the website on a Friday evening?
Because the site deserved a weekend and the server deserved a break. 😎
# AAEFAA-Project
# AAEFAA-Project
# AAEFAA-Project
# AAEFAA
# AAEFAA
# AAEFAA
# AAEFAA
# AAEFAA
# AAEFAA
