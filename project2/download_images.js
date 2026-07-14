const fs = require('fs');
const https = require('https');
const path = require('path');

const images = {
  "screenshot_pc.png": "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/1d83c447-4cb9-4027-a2bc-6fa7a6421f03",
  "pc_monitor.png": "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/6e537ffe-9d53-4095-87a1-e4dca28e1f73",
  "screenshot_mobile.png": "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/62da0b15-3048-4cbb-917f-c79a0dd9ef83",
  "mobile_phone.png": "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/31fc6e27-17ba-44e5-a16c-ce6b6f42ef6d",
  "pc_monitor_outro.png": "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/8d4146e1-542c-412b-8bdf-4c64bf7883b8",
  "character_left.png": "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/1e34e5bf-9ae2-49cf-beb3-3a517c68aeb1",
  "character_right.png": "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/c339db47-c86b-4702-b63b-e339a2cc3fbf",
  "static_site_1.png": "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/850b4209-92c9-4e51-9915-77b0c9b6d89c",
  "static_site_2.png": "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/f6f42665-d779-4f7a-a8ac-36d6106864a2",
  "static_site_3.png": "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/46188f1c-bb56-49a4-b70c-8871ad7dc75f",
  "dream_drawing_banner.png": "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/f07d8870-2bb7-405e-8390-c0e12624915e",
  "dream_drawing_pc_mockup.png": "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/b2c7dde5-52cb-4eef-9aae-f6efb0481b38",
  "process_flow.png": "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/22ac3777-d6d7-4449-b71b-8d850e82848f",
  "pink_figure_detail.png": "https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/ed8f92cf-2861-4c02-9029-6c7ef4dc51a1"
};

const dir = path.join(__dirname, 'images');
if (!fs.existsSync(dir)){
    fs.mkdirSync(dir);
}

function download(url, filepath) {
    return new Promise((resolve, reject) => {
        https.get(url, (res) => {
            if (res.statusCode === 200) {
                const fileStream = fs.createWriteStream(filepath);
                res.pipe(fileStream);
                fileStream.on('finish', () => {
                    fileStream.close();
                    console.log(`Downloaded: ${path.basename(filepath)}`);
                    resolve();
                });
            } else {
                reject(new Error(`Failed to download ${url}: status code ${res.statusCode}`));
            }
        }).on('error', (err) => {
            reject(err);
        });
    });
}

async function downloadAll() {
    for (const [filename, url] of Object.entries(images)) {
        try {
            await download(url, path.join(dir, filename));
        } catch (e) {
            console.error(`Error downloading ${filename}:`, e.message);
        }
    }
    console.log("All downloads completed!");
}

downloadAll();
