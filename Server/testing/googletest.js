import { checVirusTotal } from '../controller/url.js';
import dotenv from 'dotenv';
dotenv.config();

const testUrls = [
    'https://testsafebrowsing.appspot.com/s/malware.html', // Known malware
    'https://google.com', // Safe
    'https://testsafebrowsing.appspot.com/s/phishing.html' // Phishing
];

async function testGoogle() {
    for (const url of testUrls) {
        console.log(`\nTesting: ${url}`);
        try {
            // const result = await checkGoogle(url);
               const result = await checVirusTotal(url);

            console.log('Status:', result.isThreat ? '⚠️ Threat' : '✅ Safe');
            console.log('Threat Types:', result.threatTypes);
            console.log('Data:', result.data?.threat || 'No threats found');
            console.log(result);
        } catch (error) {
            console.error('Test failed:', error.message);
        }
    }
}
testGoogle();

