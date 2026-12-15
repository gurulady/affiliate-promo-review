# Affiliate Promo Review Template

A professional affiliate product review template with integrated email capture that sends leads to Global Control.

## Features

- ✅ Professional review layout with Tailwind CSS
- ✅ Email capture modal/popup before affiliate link
- ✅ Global Control integration (creates contact + applies tag)
- ✅ Mobile responsive design
- ✅ Exit intent detection (optional)
- ✅ FTC compliant affiliate disclosure
- ✅ Bonus showcase section
- ✅ FAQ accordion
- ✅ Social proof/testimonials section

## Setup Instructions

### 1. Configure Global Control API Key

Edit the `CONFIG` object in `review-template.html`:

```javascript
const CONFIG = {
    gcApiKey: 'YOUR_GC_API_KEY_HERE', // Replace with your Global Control API key
    gcBaseUrl: 'https://api.globalcontrol.io/api/ai',
    gcTagName: 'Matilda Recommends', // The tag to apply to new contacts
    affiliateLink: 'https://matildacole.com/recommends',
    productName: 'Product Name',
    bonusValue: '1,997'
};
```

### 2. Create the "Matilda Recommends" Tag in Global Control

1. Log into your Global Control dashboard
2. Go to Tags section
3. Create a new tag called "Matilda Recommends"
4. The template will automatically find and apply this tag

### 3. Customize the Template Variables

Replace all `{{variable_name}}` placeholders with your actual content:

| Variable | Description |
|----------|-------------|
| `{{product_name}}` | Name of the product being reviewed |
| `{{product_tagline}}` | Short catchy description |
| `{{vendor_name}}` | Product creator/vendor name |
| `{{rating}}` | Your rating (e.g., 4.5) |
| `{{price}}` | Product price |
| `{{launch_date}}` | When it launches |
| `{{niche}}` | Category (e.g., "Software", "Course") |
| `{{product_overview}}` | Brief overview paragraph |
| `{{product_description}}` | Detailed description |
| `{{total_bonus_value}}` | Total value of your bonuses |
| `{{verdict}}` | Your final review summary |
| `{{current_year}}` | Current year (e.g., 2026) |

### 4. Features Section

Replace the `{{#features}}` block with actual features:

```html
<div class="gradient-border">
    <div class="p-6">
        <h3 class="font-bold text-lg text-brand-700 mb-2">Feature Title</h3>
        <p class="text-gray-600">Feature description goes here.</p>
    </div>
</div>
```

### 5. Pros & Cons

Replace `{{#pros}}` and `{{#cons}}` blocks with list items:

```html
<li class="flex items-start gap-2 text-green-700">
    <span class="mt-1 flex-shrink-0">✅</span>
    <span>Your pro here</span>
</li>
```

### 6. Pricing Tiers

Replace `{{#pricing_tiers}}` with table rows:

```html
<tr class="border-b border-gray-100 hover:bg-gray-50">
    <td class="py-3 px-6 font-medium">Front End</td>
    <td class="py-3 px-6 text-brand-700 font-bold">$47</td>
    <td class="py-3 px-6 text-gray-600">Main product with core features</td>
</tr>
```

### 7. Bonuses

Replace `{{#bonuses}}` with bonus cards:

```html
<div class="bg-white border-2 border-brand-100 rounded-xl p-6 shadow-sm hover:shadow-md transition">
    <div class="flex items-start gap-4">
        <div class="bg-brand-100 text-brand-700 font-bold text-xl w-12 h-12 flex items-center justify-center rounded-lg flex-shrink-0">1</div>
        <div>
            <h3 class="font-bold text-lg text-gray-900">Bonus Name <span class="text-accent-500">(Value: $297)</span></h3>
            <p class="text-gray-600 mt-1">Bonus description here.</p>
        </div>
    </div>
</div>
```

### 8. FAQ Section

Replace `{{#faqs}}` with FAQ items:

```html
<details class="bg-white border border-gray-200 rounded-xl overflow-hidden group">
    <summary class="cursor-pointer px-6 py-4 font-semibold text-gray-800 hover:bg-gray-50 flex items-center justify-between">
        Question goes here?
        <span class="text-brand-500 group-open:rotate-180 transition-transform">▼</span>
    </summary>
    <div class="px-6 pb-4 text-gray-600">Answer goes here.</div>
</details>
```

### 9. Testimonials

Replace `{{#testimonials}}` with testimonial cards:

```html
<div class="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
    <div class="flex items-center gap-1 mb-3">
        <span class="star-filled">★</span><span class="star-filled">★</span><span class="star-filled">★</span><span class="star-filled">★</span><span class="star-filled">★</span>
    </div>
    <p class="text-gray-700 italic mb-4">"Testimonial text here."</p>
    <p class="font-semibold text-gray-900">— Person Name</p>
</div>
```

## How It Works

1. **Visitor clicks CTA button** → Email modal opens
2. **Visitor enters email** → Contact created in Global Control
3. **Tag applied** → "Matilda Recommends" tag is added
4. **Success message shown** → Auto-redirect to affiliate link after 3 seconds
5. **Lead captured** → You can now follow up via Global Control

## Deployment

This is a static HTML file that can be deployed to:

- Vercel
- Netlify
- GitHub Pages
- Any web hosting

### Deploy to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

## Security Notes

⚠️ **IMPORTANT**: The API key in the JavaScript is visible to anyone who views the page source. For production use, consider:

1. Using a backend proxy to hide the API key
2. Implementing rate limiting
3. Adding CAPTCHA to prevent spam

## Customization

### Change the Tag Name

Edit `gcTagName` in the CONFIG object:

```javascript
gcTagName: 'Your Custom Tag Name'
```

### Enable Exit Intent Popup

Uncomment this line in the JavaScript:

```javascript
// openEmailModal();
```

### Change Auto-Redirect Timing

Modify the setTimeout delay (in milliseconds):

```javascript
setTimeout(() => {
    window.location.href = CONFIG.affiliateLink;
}, 5000); // 5 seconds
```

## Support

For Global Control API documentation: https://api.globalcontrol.io/ai-api-docs

## License

Free to use for your affiliate marketing campaigns.