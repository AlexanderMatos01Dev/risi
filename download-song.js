import fs from 'fs';
import path from 'path';

async function download() {
  const fileId = '1CwDzEf2YMDhcrBjYaROJAcI4p1yZV6Tp';
  const url = `https://docs.google.com/uc?export=download&id=${fileId}`;
  
  const outDir = './public';
  if (!fs.existsSync(outDir)) {
    fs.mkdirSync(outDir, { recursive: true });
  }
  
  const dest = path.join(outDir, 'still-with-you.mp3');
  console.log('Starting download from Google Drive...', url);
  
  try {
    const response = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
      }
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    // Google Drive occasionally shows a virus scan warning for larger files/unrecognized formats.
    // If the response is HTML, it might be the confirmation page. Let's inspect the headers and output.
    const contentType = response.headers.get('content-type') || '';
    
    if (contentType.includes('text/html')) {
      console.log('Received HTML response. Parsing for Google Drive safety warning confirmation page...');
      const text = await response.text();
      
      // Look for confirmation token
      // Usually like: href="/uc?export=download&amp;confirm=xxxx&amp;id=..."
      const confirmMatch = text.match(/confirm=([a-zA-Z0-9_\\-]+)/);
      if (confirmMatch && confirmMatch[1]) {
        const token = confirmMatch[1];
        console.log(`Found safety confirmation token: ${token}. Re-fetching with confirmation...`);
        const confirmUrl = `https://docs.google.com/uc?export=download&confirm=${token}&id=${fileId}`;
        const confirmResponse = await fetch(confirmUrl, {
          headers: {
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
          }
        });
        if (!confirmResponse.ok) {
          throw new Error(`HTTP error during confirmation! status: ${confirmResponse.status}`);
        }
        const arrayBuffer = await confirmResponse.arrayBuffer();
        const buffer = Buffer.from(arrayBuffer);
        fs.writeFileSync(dest, buffer);
        console.log(`Successfully downloaded with token! Saved to ${dest}. Size: ${buffer.length} bytes`);
      } else {
        // Just write what we got, or log warning
        console.error('Could not find confirmation token in page. Saving HTML response anyway as fallback.');
        fs.writeFileSync(dest, Buffer.from(text));
      }
    } else {
      const arrayBuffer = await response.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);
      fs.writeFileSync(dest, buffer);
      console.log(`Successfully downloaded! Saved to ${dest}. Size: ${buffer.length} bytes`);
    }
  } catch (error) {
    console.error('Error during download:', error);
    process.exit(1);
  }
}

download();
