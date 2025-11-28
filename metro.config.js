const { getDefaultConfig } = require('expo/metro-config');

// Polyfill for URL.canParse which is missing in Node.js < 18.17.0
if (typeof URL.canParse !== 'function') {
    URL.canParse = function (url, base) {
        try {
            new URL(url, base);
            return true;
        } catch (e) {
            return false;
        }
    };
}

const config = getDefaultConfig(__dirname);

module.exports = config;
