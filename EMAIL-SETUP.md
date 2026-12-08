# Emails (EmailJS, free, no server)

The site sends two emails through EmailJS:
1. **Order confirmation** when a customer presses Place Order (template in `email-template-order.html`).
2. **Newsletter welcome** when someone subscribes on the homepage (template in `email-template-newsletter.html`).

The keys are in `email-config.js`. The public key is meant to be visible in a website.

## Templates (EmailJS > Email Templates)
| Template | To Email | Subject |
|---|---|---|
| Order (`orderTemplateId`) | `{{to_email}}` | `Order {{order_id}} confirmed, salamat {{to_name}}!` |
| Newsletter (`newsletterTemplateId`) | `{{to_email}}` | `Welcome to PormaTika!` |

Paste each HTML file into the template's Code Editor (`</>`).

## If it fails
- The confirmation screen / newsletter message shows EmailJS's reason after the colon (wrong ID, "To Email" not `{{to_email}}`, Gmail needs reconnecting).
- Nothing arrives: check Spam and EmailJS Dashboard > Email History.
- EmailJS only works over http(s) such as GitHub Pages, not by opening the file directly.
- Free plan: 200 emails/month and 2 templates.
