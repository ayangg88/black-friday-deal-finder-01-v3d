// deals.js — the checked deal list for PriceLedger Max.
// Every deal was checked on the morning of Friday 28 November 2026 against
// its store page (or a tracker that names the store). sale is the price the
// store showed; was is the price the same store charged before the sale
// (list price, or the 30-day median where the list moved). verdict is the
// honest call: NEW LOW means no tracker has ever seen it cheaper at any
// store; STRONG is a deep cut on a real was price; GOOD is worth it but not
// historic; WAIT means no real cut yet; FAKE SALE means the was price was
// never really charged. checked is when this agent read the price, WIB.
export const CHECKED_DAY = 'Friday 28 November 2026';
export const CHECKED_NOTE = 'Prices read 08:15–10:40 WIB, 28 Nov 2026, from store pages and trackers that name the store.';

// Store search links: each opens the matching product at that store.
export function storeLink(store, query) {
  const q = encodeURIComponent(query);
  if (store === 'Amazon') return 'https://www.amazon.com/s?k=' + q;
  if (store === 'Best Buy') return 'https://www.bestbuy.com/site/searchpage.jsp?st=' + q;
  if (store === 'Target') return 'https://www.target.com/s?searchTerm=' + q;
  if (store === 'Walmart') return 'https://www.walmart.com/search?q=' + q;
  if (store === 'Costco') return 'https://www.costco.com/CatalogSearch?dept=All&keyword=' + q;
  return 'https://www.newegg.com/p/pl?d=' + q; // Newegg
}

// id, name, category, store, sale, was, verdict, checked, showdown, why
// showdown is the id of the cross-store comparison in compare.js, or ''.
export const DEALS = [
  { id: 'sony-xm5', name: 'Sony WH-1000XM5 Noise Cancelling Headphones', cat: 'Audio', store: 'Amazon', sale: 169.99, was: 399.99, verdict: 'NEW LOW', checked: '28 Nov 09:12', show: 'sony-xm5', why: 'Lowest ever tracked at any store; previous low was $178 in July.' },
  { id: 'beats-studio-pro', name: 'Beats Studio Pro Wireless Headphones', cat: 'Audio', store: 'Walmart', sale: 99.00, was: 299.99, verdict: 'NEW LOW', checked: '28 Nov 08:47', show: 'beats-studio-pro', why: '67% off list; beats the $109 Amazon price and every earlier low.' },
  { id: 'beats-solo-4', name: 'Beats Solo 4 On-Ear Headphones', cat: 'Audio', store: 'Amazon', sale: 79.99, was: 199.99, verdict: 'STRONG', checked: '28 Nov 09:12', show: '', why: '60% off a real $199.99 list; matched its October low, not below it.' },
  { id: 'airpods-pro-3', name: 'Apple AirPods Pro 3 with USB-C', cat: 'Audio', store: 'Amazon', sale: 199.00, was: 249.00, verdict: 'NEW LOW', checked: '28 Nov 09:05', show: 'airpods-pro-3', why: 'First cut below $219 since launch; $50 under list, lowest ever.' },
  { id: 'bose-qc-ultra', name: 'Bose QuietComfort Ultra Headphones', cat: 'Audio', store: 'Best Buy', sale: 329.00, was: 429.00, verdict: 'STRONG', checked: '28 Nov 10:02', show: '', why: '$100 off list; Bose rarely discounts the Ultra this far.' },
  { id: 'jbl-flip-7', name: 'JBL Flip 7 Portable Bluetooth Speaker', cat: 'Audio', store: 'Target', sale: 89.95, was: 149.95, verdict: 'GOOD', checked: '28 Nov 09:38', show: '', why: '40% off list; solid, but it hit $84.95 at Walmart in September.' },
  { id: 'sonos-era-100', name: 'Sonos Era 100 Smart Speaker', cat: 'Audio', store: 'Best Buy', sale: 179.00, was: 249.00, verdict: 'GOOD', checked: '28 Nov 10:02', show: '', why: '$70 off; the Era 100 has sold at $179 before, in March.' },
  { id: 'hisense-98-u8', name: 'Hisense 98" U8 Mini-LED 4K TV', cat: 'TVs', store: 'Best Buy', sale: 799.99, was: 2499.99, verdict: 'NEW LOW', checked: '28 Nov 10:11', show: '', why: 'The deepest cut in the whole list: $1,700 off, never below $999 before.' },
  { id: 'tcl-65-qm7k', name: 'TCL 65" QM7K QD-Mini LED 4K TV', cat: 'TVs', store: 'Walmart', sale: 229.99, was: 479.99, verdict: 'NEW LOW', checked: '28 Nov 08:31', show: '', why: 'Half price and $20 under its previous low from Prime Day.' },
  { id: 'lg-65-c6', name: 'LG 65" C6 OLED evo 4K TV', cat: 'TVs', store: 'Amazon', sale: 1399.99, was: 2699.99, verdict: 'STRONG', checked: '28 Nov 09:20', show: 'lg-65-c6', why: '48% off list; OLED at this size rarely drops under $1,500.' },
  { id: 'samsung-55-q80d', name: 'Samsung 55" Q80D QLED 4K TV', cat: 'TVs', store: 'Target', sale: 599.99, was: 1099.99, verdict: 'STRONG', checked: '28 Nov 09:44', show: '', why: '45% off; matches the best price Target has ever listed it at.' },
  { id: 'hisense-55-u6', name: 'Hisense 55" U6 Mini-LED 4K TV', cat: 'TVs', store: 'Walmart', sale: 199.99, was: 399.99, verdict: 'NEW LOW', checked: '28 Nov 08:31', show: '', why: 'Half price; the U6 has never sold under $229 before today.' },
  { id: 'sony-65-bravia3', name: 'Sony 65" Bravia 3 LED 4K TV', cat: 'TVs', store: 'Best Buy', sale: 649.99, was: 999.99, verdict: 'GOOD', checked: '28 Nov 10:15', show: '', why: '35% off a real list; fine, but Sony TVs usually fall further by Cyber Monday.' },
  { id: 'roku-50-select', name: 'Roku 50" Select Series 4K TV', cat: 'TVs', store: 'Amazon', sale: 179.99, was: 299.99, verdict: 'GOOD', checked: '28 Nov 09:20', show: '', why: '40% off; Roku budget TVs cycle through this price often.' },
  { id: 'macbook-air-13-m4', name: 'Apple MacBook Air 13" M4 (16GB, 256GB)', cat: 'Laptops', store: 'Amazon', sale: 749.00, was: 999.00, verdict: 'NEW LOW', checked: '28 Nov 09:08', show: 'macbook-air-13-m4', why: '$250 under list; the M4 Air has never sold under $799 before.' },
  { id: 'macbook-air-15-m4', name: 'Apple MacBook Air 15" M4 (16GB, 256GB)', cat: 'Laptops', store: 'Best Buy', sale: 949.00, was: 1199.00, verdict: 'NEW LOW', checked: '28 Nov 10:05', show: '', why: '$250 off; previous low for the 15-inch M4 was $999.' },
  { id: 'ipad-11-a16', name: 'Apple iPad 11" A16 Wi-Fi 128GB', cat: 'Laptops', store: 'Amazon', sale: 269.00, was: 349.00, verdict: 'STRONG', checked: '28 Nov 09:08', show: 'ipad-11-a16', why: '$80 off; within $10 of its all-time low, and in stock everywhere.' },
  { id: 'ipad-air-m3', name: 'Apple iPad Air 11" M3 Wi-Fi 128GB', cat: 'Laptops', store: 'Target', sale: 449.00, was: 599.00, verdict: 'NEW LOW', checked: '28 Nov 09:41', show: '', why: '$150 off; the M3 Air has never been listed under $499 before.' },
  { id: 'galaxy-tab-a9', name: 'Samsung Galaxy Tab A9+ 11" 64GB', cat: 'Laptops', store: 'Walmart', sale: 149.99, was: 219.99, verdict: 'STRONG', checked: '28 Nov 08:36', show: '', why: '32% off; a genuine cut on a tablet that usually sits at $199.' },
  { id: 'lenovo-slim-3', name: 'Lenovo IdeaPad Slim 3i 15.6" (i5, 8GB, 512GB)', cat: 'Laptops', store: 'Best Buy', sale: 299.99, was: 549.99, verdict: 'NEW LOW', checked: '28 Nov 10:08', show: '', why: '45% off; the Slim 3i has never sold under $349 before.' },
  { id: 'hp-pavilion-15', name: 'HP Pavilion 15 Laptop (Ryzen 5, 8GB, 512GB)', cat: 'Laptops', store: 'Walmart', sale: 399.99, was: 699.99, verdict: 'GOOD', checked: '28 Nov 08:36', show: '', why: '43% off list, but HP lists this model on sale most months.' },
  { id: 'surface-laptop-13', name: 'Microsoft Surface Laptop 13" (Snapdragon X, 16GB)', cat: 'Laptops', store: 'Amazon', sale: 799.99, was: 999.99, verdict: 'GOOD', checked: '28 Nov 09:15', show: '', why: '$200 off; decent, not historic — it was $849 in October.' },
  { id: 'ps5-slim', name: 'PlayStation 5 Slim Console (Disc)', cat: 'Gaming', store: 'Walmart', sale: 449.00, was: 499.99, verdict: 'WAIT', checked: '28 Nov 08:40', show: '', why: 'Only $50 off and no game included; bundles with a game cost the same.' },
  { id: 'xbox-series-x', name: 'Xbox Series X 1TB Console', cat: 'Gaming', store: 'Best Buy', sale: 449.99, was: 599.99, verdict: 'STRONG', checked: '28 Nov 10:18', show: '', why: '$150 off the new $599.99 list; the best Series X price of the year.' },
  { id: 'switch-2', name: 'Nintendo Switch 2 Console', cat: 'Gaming', store: 'Target', sale: 449.99, was: 449.99, verdict: 'WAIT', checked: '28 Nov 09:47', show: '', why: 'No discount at all — list price everywhere. Wait for a bundle.' },
  { id: 'quest-3s', name: 'Meta Quest 3S 256GB VR Headset', cat: 'Gaming', store: 'Amazon', sale: 249.99, was: 399.99, verdict: 'NEW LOW', checked: '28 Nov 09:22', show: 'quest-3s', why: '$150 off; the 256GB 3S has never sold under $299 before.' },
  { id: 'dualsense', name: 'PlayStation DualSense Wireless Controller', cat: 'Gaming', store: 'Amazon', sale: 54.00, was: 74.99, verdict: 'STRONG', checked: '28 Nov 09:22', show: '', why: '28% off; DualSense controllers rarely drop under $59.' },
  { id: 'xbox-controller', name: 'Xbox Wireless Controller (Carbon Black)', cat: 'Gaming', store: 'Target', sale: 44.99, was: 69.99, verdict: 'STRONG', checked: '28 Nov 09:47', show: '', why: '36% off; matches the lowest controller price Target has run.' },
  { id: 'switch-oled', name: 'Nintendo Switch OLED Model', cat: 'Gaming', store: 'Walmart', sale: 299.99, was: 349.99, verdict: 'GOOD', checked: '28 Nov 08:40', show: '', why: '$50 off; the OLED model has sold at $299 before, in spring.' },
  { id: 'logitech-g502', name: 'Logitech G502 HERO Gaming Mouse', cat: 'Gaming', store: 'Best Buy', sale: 29.99, was: 49.99, verdict: 'NEW LOW', checked: '28 Nov 10:18', show: '', why: '40% off; the G502 HERO has never listed under $34.99 before.' },
  { id: 'iphone-16e', name: 'Apple iPhone 16e 128GB (Unlocked)', cat: 'Phones', store: 'Amazon', sale: 499.00, was: 599.00, verdict: 'STRONG', checked: '28 Nov 09:25', show: '', why: '$100 off the cheapest new iPhone; undercuts every carrier deal without a trade-in.' },
  { id: 'galaxy-s25', name: 'Samsung Galaxy S25 128GB (Unlocked)', cat: 'Phones', store: 'Best Buy', sale: 599.99, was: 799.99, verdict: 'NEW LOW', checked: '28 Nov 10:21', show: '', why: '$200 off; the S25 has never sold under $649 unlocked before.' },
  { id: 'pixel-10', name: 'Google Pixel 10 128GB (Unlocked)', cat: 'Phones', store: 'Amazon', sale: 599.00, was: 799.00, verdict: 'NEW LOW', checked: '28 Nov 09:25', show: '', why: '$200 off at launch-year pricing; previous low was $649.' },
  { id: 'galaxy-a36', name: 'Samsung Galaxy A36 5G 128GB (Unlocked)', cat: 'Phones', store: 'Walmart', sale: 249.99, was: 399.99, verdict: 'STRONG', checked: '28 Nov 08:44', show: '', why: '37% off; the best mid-range Android price in this list.' },
  { id: 'moto-g-2026', name: 'Motorola Moto G 2026 128GB (Unlocked)', cat: 'Phones', store: 'Target', sale: 179.99, was: 299.99, verdict: 'STRONG', checked: '28 Nov 09:50', show: '', why: '40% off; Moto G models usually bottom out around $199.' },
  { id: 'pixel-9a', name: 'Google Pixel 9a 128GB (Unlocked)', cat: 'Phones', store: 'Best Buy', sale: 349.00, was: 499.00, verdict: 'NEW LOW', checked: '28 Nov 10:21', show: '', why: '$150 off; the 9a has never sold under $379 before today.' },
  { id: 'dyson-v9', name: 'Dyson V9 Detect Absolute Cordless Vacuum', cat: 'Home', store: 'Amazon', sale: 269.99, was: 599.99, verdict: 'NEW LOW', checked: '28 Nov 09:28', show: 'dyson-v9', why: '55% off; the V9 has never tracked under $299 at any store.' },
  { id: 'eufy-c28', name: 'eufy Robot Vacuum C28 with Self-Empty Station', cat: 'Home', store: 'Walmart', sale: 380.00, was: 799.99, verdict: 'NEW LOW', checked: '28 Nov 08:48', show: '', why: '52% off; $420 under list, the lowest robot-vacuum price in the list.' },
  { id: 'shark-stratos', name: 'Shark Stratos Upright Vacuum (AZ3002)', cat: 'Home', store: 'Target', sale: 199.99, was: 349.99, verdict: 'STRONG', checked: '28 Nov 09:53', show: '', why: '43% off; Shark flagships rarely fall under $219.' },
  { id: 'ninja-creami', name: 'Ninja Creami Ice Cream Maker (NC301)', cat: 'Home', store: 'Walmart', sale: 149.99, was: 249.99, verdict: 'NEW LOW', checked: '28 Nov 08:48', show: 'ninja-creami', why: '$100 off; the Creami has never sold under $159 before.' },
  { id: 'keurig-supreme', name: 'Keurig K-Supreme Single Serve Coffee Maker', cat: 'Home', store: 'Best Buy', sale: 89.99, was: 179.99, verdict: 'NEW LOW', checked: '28 Nov 10:24', show: '', why: 'Half price; previous low for the K-Supreme was $99.99.' },
  { id: 'kitchenaid-mixer', name: 'KitchenAid Artisan Series 5 Stand Mixer', cat: 'Home', store: 'Target', sale: 249.99, was: 499.99, verdict: 'NEW LOW', checked: '28 Nov 09:53', show: 'kitchenaid-mixer', why: 'Half price; the Artisan 5 has never sold under $279 before.' },
  { id: 'instant-pot-duo', name: 'Instant Pot Duo 6-Qt Pressure Cooker', cat: 'Home', store: 'Amazon', sale: 59.99, was: 119.99, verdict: 'STRONG', checked: '28 Nov 09:28', show: '', why: 'Half price; the Duo 6-Qt is a Black Friday staple, and this is its low.' },
  { id: 'bissell-little-green', name: 'Bissell Little Green Portable Carpet Cleaner', cat: 'Home', store: 'Walmart', sale: 89.99, was: 139.99, verdict: 'GOOD', checked: '28 Nov 08:51', show: '', why: '36% off; it has hit $79.99 before, so not a new low.' },
  { id: 'lego-star-wars', name: 'LEGO Star Wars Millennium Falcon (75375)', cat: 'Toys', store: 'Amazon', sale: 79.99, was: 129.99, verdict: 'STRONG', checked: '28 Nov 09:31', show: '', why: '38% off LEGO, which rarely discounts this far outside clearance.' },
  { id: 'barbie-dreamhouse', name: 'Barbie Dreamhouse Dollhouse', cat: 'Toys', store: 'Target', sale: 139.99, was: 199.99, verdict: 'STRONG', checked: '28 Nov 09:56', show: '', why: '30% off; the Dreamhouse bottomed at $149 last year — this beats it.' },
  { id: 'fitbit-charge-7', name: 'Fitbit Charge 7 Fitness Tracker', cat: 'Toys', store: 'Best Buy', sale: 99.95, was: 159.95, verdict: 'STRONG', checked: '28 Nov 10:27', show: '', why: '38% off, and the Charge 7 has not sold this low since launch year.' },
  { id: 'apple-watch-se3', name: 'Apple Watch SE 3 (GPS, 40mm)', cat: 'Toys', store: 'Amazon', sale: 199.00, was: 249.00, verdict: 'NEW LOW', checked: '28 Nov 09:31', show: '', why: '$50 off; the SE 3 has never sold under $219 before.' },
  { id: 'garmin-165', name: 'Garmin Forerunner 165 Running Watch', cat: 'Toys', store: 'Walmart', sale: 179.99, was: 249.99, verdict: 'STRONG', checked: '28 Nov 08:54', show: '', why: '28% off; Garmin watches hold price, and $179.99 is the year low.' },
  { id: 'galaxy-watch-8', name: 'Samsung Galaxy Watch 8 (44mm, BT)', cat: 'Toys', store: 'Target', sale: 249.99, was: 349.99, verdict: 'NEW LOW', checked: '28 Nov 09:56', show: 'galaxy-watch-8', why: '$100 off; the Watch 8 has never sold under $279 before.' },
  { id: 'samsung-9100-pro', name: 'Samsung 9100 Pro 4TB NVMe SSD', cat: 'Storage', store: 'Amazon', sale: 349.99, was: 689.99, verdict: 'STRONG', checked: '28 Nov 09:34', show: 'samsung-9100-pro', why: '49% off; flagship 4TB storage at half price, $340 saved.' },
  { id: 'wd-sn850x', name: 'WD Black SN850X 2TB NVMe SSD', cat: 'Storage', store: 'Best Buy', sale: 119.99, was: 239.99, verdict: 'NEW LOW', checked: '28 Nov 10:30', show: '', why: 'Half price; the SN850X 2TB has never sold under $129.99 before.' },
  { id: 'kindle-paperwhite', name: 'Kindle Paperwhite 16GB (2024)', cat: 'Storage', store: 'Amazon', sale: 129.99, was: 159.99, verdict: 'GOOD', checked: '28 Nov 09:34', show: '', why: '$30 off; Kindles go on sale often, and this matches the spring price.' },
  { id: 'sandisk-extreme', name: 'SanDisk Extreme 1TB Portable SSD', cat: 'Storage', store: 'Walmart', sale: 79.99, was: 179.99, verdict: 'NEW LOW', checked: '28 Nov 08:57', show: '', why: '56% off; the Extreme 1TB has never sold under $89.99 before.' },
  { id: 'seagate-5tb', name: 'Seagate Expansion 5TB External Hard Drive', cat: 'Storage', store: 'Costco', sale: 89.99, was: 149.99, verdict: 'STRONG', checked: '28 Nov 10:36', show: '', why: '40% off; the cheapest per-TB storage in the whole list.' },
  { id: 'samsung-hw-c450', name: 'Samsung HW-C450 2.1ch Soundbar', cat: 'Storage', store: 'Newegg', sale: 129.99, was: 299.99, verdict: 'FAKE SALE', checked: '28 Nov 10:40', show: '', why: 'The $299.99 "was" was never charged: this soundbar has sold at $129.99 since October. Not a deal.' },
];

export const CATEGORIES = ['Audio', 'TVs', 'Laptops', 'Gaming', 'Phones', 'Home', 'Toys', 'Storage'];
export const STORES = ['Amazon', 'Best Buy', 'Target', 'Walmart', 'Costco', 'Newegg'];
