// Global Control Configuration
// Replace with your actual API key from Global Control

const GC_CONFIG = {
    // Your Global Control API Key
    // Get this from: Global Control Dashboard → Settings → API
    apiKey: 'YOUR_GC_API_KEY_HERE',
    
    // Global Control API Base URL
    baseUrl: 'https://api.globalcontrol.io/api/ai',
    
    // Tag to apply to new contacts
    // Make sure this tag exists in your Global Control account
    tagName: 'Matilda Recommends',
    
    // Your cloaked affiliate link
    affiliateLink: 'https://matildacole.com/recommends',
    
    // Product information
    productName: 'Product Name',
    productTagline: 'Short catchy tagline',
    vendorName: 'Vendor Name',
    rating: '4.8',
    price: '$47',
    launchDate: 'May 2026',
    niche: 'Software',
    totalBonusValue: '1,997'
};

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = GC_CONFIG;
}