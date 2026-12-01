# G.S.H Sports — Manual Testing Checklist

Testing status: Not yet executed. All checks start as Pending.

## Branding and navigation

| Test | Expected result | Status |
|---|---|---|
| Page title and brand | G.S.H Sports branding is visible | Pending |
| Logo | Supplied G.S.H Sports logo loads without a broken image | Pending |
| Navigation | Home, Catalogue, Collection and Contact links work | Pending |
| Responsive header | Header remains usable on desktop and mobile | Pending |

## Catalogue

| Test | Expected result | Status |
|---|---|---|
| Initial catalogue | Clear empty-catalogue message appears | Pending |
| Unrelated sample products | Body Lotion, Premium Coffee and Headphones are absent | Pending |
| Category labels | Approved sports categories are visible | Pending |
| Search control | Disabled while catalogue is empty | Pending |

## Cart and checkout

| Test | Expected result | Status |
|---|---|---|
| Initial cart | Empty cart and KSh 0 totals appear | Pending |
| Empty checkout | WhatsApp checkout is disabled | Pending |
| Delivery workflow | No delivery-location field or delivery wording appears | Pending |
| Collection instructions | Shop collection in Garissa is stated | Pending |
| Payment instructions | Cash/M-Pesa at shop and full payment before release are stated | Pending |

## WhatsApp configuration

| Test | Expected result | Status |
|---|---|---|
| Temporary number | `254795554992` is configurable in `js/app.js` | Pending |
| Phone validation | Valid Kenyan mobile numbers are accepted; invalid numbers rejected | Pending |
| Order message | When real products are later configured, message describes collection and does not claim order confirmation or stock reservation | Pending |

## Browser and safety checks

| Test | Expected result | Status |
|---|---|---|
| Local Storage | Invalid or obsolete cart entries do not create products | Pending |
| Dynamic text | Product/customer values are inserted using text-safe DOM APIs | Pending |
| Desktop layout | No horizontal overflow or clipped content | Pending |
| Mobile layout | Content and controls remain readable and usable | Pending |
| Console | No uncaught JavaScript errors during the checks | Pending |

## Final result

Not tested. Record browser, device, date and actual outcome before changing any status to Passed.
