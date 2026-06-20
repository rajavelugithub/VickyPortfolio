# Raja Velu — Professional Developer Portfolio

A responsive static portfolio web application built with a minimalist luxury aesthetic. This application showcases professional projects, technical skills, academic history, and cloud architecture credentials featuring customized background layers, high-definition background video integration, and fluid scroll-guided animations using React, Vite, Tailwind CSS, and Framer Motion.

---

## 💻 Local Machine Setup & Execution

Follow these steps to run, develop, and preview the portfolio website on your local workstation.

### Prerequisites
- **Node.js**: Version 18.x or above (LTS recommended)
- **NPM**: Version 9.x or above (pre-packaged with Node.js)

### Step 1: Install Dependencies
Open your system terminal, navigate to the project directory, and install the library requirements:
```bash
npm install
```

### Step 2: Start Development Server
Boot up the fast local development server with Hot Module Replacement (HMR):
```bash
npm run dev
```
Once started, the terminal will provide a local address. Open your browser and navigate to:
**`http://localhost:3000`** (or the port specified in your console).

### Step 3: Build for Production
To bundle and optimize the application assets for high performance (minified, code-split scripts, optimized CSS tree):
```bash
npm run build
```
This script transpiles the TypeScript assets and outputs high-performance static files directly into the **`dist/`** directory.

### Step 4: Preview Production Bundle
To spin up a local server hosting the ready-to-deploy static compilation from the `dist/` directory:
```bash
npm run preview
```

---

## ☁️ AWS S3 Hosting & DNS Custom Domain Guide

This section outlines how to host your compiled codebase as a high-speed, cost-effective static website on **Amazon S3 (Simple Storage Service)** and map it to your custom domain registry to share it with the world.

### Step 1: Generate the Production Output
Ensure you run the build script locally to generate the optimized output:
```bash
npm run build
```
The compilation results inside the newly created **`dist/`** directory are the exact assets you will upload to AWS S3.

---

### Step 2: Provision an AWS S3 Bucket

1. Log in to your [AWS Management Console](https://console.aws.amazon.com/).
2. Search for and navigate to the **S3** service dashboard.
3. Click the orange **Create bucket** button.
4. Input your **Bucket name**:
   - *Crucial Rule for Custom Domains*: If your website is going to be `rajavelu.com`, name your bucket exactly `rajavelu.com`. If using `www.rajavelu.com`, name the bucket `www.rajavelu.com`.
5. Select your preferred **AWS Region** (e.g., `us-east-1` or closest to your target audience).
6. Under **Object Ownership**, keep **ACLs disabled**.
7. Under **Block Public Access settings for this bucket**:
   - **Uncheck** 🟩 "Block *all* public access".
   - Underneath, check the acknowledgment box affirming: *"I acknowledge that the current settings might result in this bucket and the objects within it becoming public."* (This is required to make your static webpage visible to standard internet traffic).
8. Scroll to the bottom and click **Create bucket**.

---

### Step 3: Enable Static Website Hosting

1. Inside S3, click on your newly created bucket name.
2. Select the **Properties** tab near the top.
3. Scroll to the absolute bottom of the page to find the **Static website hosting** pane. Click **Edit**.
4. Configure the following values:
   - **Static website hosting**: Choose **Enable**.
   - **Hosting type**: Select **Host a static website**.
   - **Index document**: Enter `index.html`.
   - **Error document**: Enter `index.html` (essential for Single-Page Applications so that any direct URL rewrites route back to the template).
5. Click **Save changes**.
6. After saving, scroll back to the **Static website hosting** section. S3 will display an active **Bucket website endpoint** resembling:
   `http://rajavelu.com.s3-website-us-east-1.amazonaws.com` (Write this down — this is your primary public rendering link).

---

### Step 4: Configure Bucket Access Policy

To make the objects in your bucket publicly readable, you must apply a Read Policy.

1. Go back to your bucket and click the **Permissions** tab.
2. Scroll to the **Bucket policy** card and click **Edit**.
3. Copy and paste the following standard bucket configuration block inside the editor:

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "PublicReadGetObject",
      "Effect": "Allow",
      "Principal": "*",
      "Action": "s3:GetObject",
      "Resource": "arn:aws:s3:::YOUR-BUCKET-NAME/*"
    }
  ]
}
```

> ⚠️ **IMPORTANT**: Replace **`YOUR-BUCKET-NAME`** with your actual bucket name (e.g., `rajavelu.com` or `www.rajavelu.com`).

4. Click **Save changes**.

---

### Step 5: Upload Compiled Dist Files

1. Go to the bucket's **Objects** tab.
2. Click the **Upload** button.
3. **CRITICAL STEP**: Open your local computer file system, enter the compiled **`dist`** directory, select **all** contents inside it (including the `assets` folder, `index.html`, etc.), and drag-and-drop them into the browser upload container.
   *Do not drag-and-drop the entire `dist` folder itself. The `index.html` file must live directly at the absolute root of the S3 bucket.*
4. Click **Upload** at the bottom of the page. Once the upload finishes, your website is immediately live and accessible via the generated S3 website endpoint URL!

---

### Step 6: Map to a Custom Domain (DNS Configuration)

To map a clean domain URL (e.g., `rajavelu.com`) to your AWS S3 address, configure your DNS depending on your chosen registrar.

#### Option A: Using AWS Route 53 (Recommended)
If your custom domain is registered with or hosted on AWS Route 53:
1. Search the AWS console for **Route 53** and navigate to your **Hosted zones**.
2. Select your custom domain and click **Create record**.
3. To configure the root domain (e.g., `rajavelu.com` with NO prefix):
   - **Record Type**: Choose **A - Route traffic to an IPv4 address and some AWS resources**.
   - **Alias**: Toggle the active state **ON**.
   - **Route traffic to**: Select **Alias to S3 website endpoint**.
   - **Choose region**: Select the exact region where your S3 bucket resides.
   - **Choose S3 bucket**: Select your S3 bucket endpoint from the dropdown menu.
4. Click **Create records**. Your domain is now linked to S3 and will propagate in minutes!

#### Option B: Third-Party Registrars (GoDaddy, Namecheap, Cloudflare, etc.)
If your domain is managed by an external provider:
1. Log in to your external domain account control panel.
2. Open your domain's **DNS Management** sheet.
3. Create a new **CNAME** record:
   - **Host / Name**: `www`
   - **Type**: `CNAME`
   - **Value / Target**: Enter the S3 website endpoint, minus the prefix protocol (e.g., `rajavelu.com.s3-website-us-east-1.amazonaws.com`). Do not include any `http://` or trailing slashes!
   - **TTL**: Keep at `Automatic` or `1 Hour`.
4. Click **Save Record**. Now, going to `www.yourdomain.com` will load your portfolio!

---

## 🔒 Optional but Recommended: Adding SSL / HTTPS Security

Amazon S3 buckets do not native support Custom HTTPS connections over custom domains. To add an SSL padlock securely (HTTP to HTTPS redirection):
1. Navigate to **AWS CloudFront** in the AWS console and select **Create distribution**.
2. Set **Origin domain** to your custom S3 Website Endpoint bucket URL (e.g., `rajavelu.com.s3-website-us-east-1.amazonaws.com`).
3. Under **Viewer protocol policy**, select **Redirect HTTP to HTTPS**.
4. Request a free SSL certificate for `rajavelu.com` and `www.rajavelu.com` via **AWS Certificate Manager (ACM)**.
5. Apply the approved SSL certificate to the Custom SSL settings in your CloudFront distribution configuration.
6. Once deployed, change your domain DNS configuration to point to the new CloudFront distribution Domain Name (e.g., `d2xyz.cloudfront.net`) instead of the S3 URL.
