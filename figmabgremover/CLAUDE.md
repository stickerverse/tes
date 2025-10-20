# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a **Figma plugin for AI-powered background removal** with integrated Stripe monetization. The plugin allows designers to remove backgrounds from images directly in Figma using two modes:
- **Auto Mode**: Automatic background removal using rembg/U2Net
- **SAM Mode**: Interactive segmentation with click-based selection using Meta's Segment Anything Model

The system uses a **credits-based monetization model**: users get 5 free credits, then purchase credit packs via Stripe.

## Architecture

```
┌─────────────────────┐         ┌──────────────────────┐         ┌─────────────┐
│  Figma Plugin       │  HTTP   │  FastAPI Service     │  POST   │   Stripe    │
│  (code.js + ui.html)│────────>│  (Python/port 38543) │<────────│  Webhooks   │
└─────────────────────┘         └──────────────────────┘         └─────────────┘
         │                               │
         v                               v
  figma.clientStorage            License Database
  (stores credits)               (in-memory → PostgreSQL)
```

### Key Components

1. **Figma Plugin Layer** (`code.js`)
   - Runs in Figma's sandboxed environment (no btoa/atob, must implement base64 manually)
   - Manages selected image nodes and exports them as PNG
   - Communicates with UI via `figma.ui.postMessage()` and `figma.ui.onmessage`
   - Stores credits in `figma.clientStorage` (persistent across sessions)
   - Manual base64 encoding/decoding (lines 10-75)
   - Tracks pending nodes in a Map to preserve original fill properties

2. **Plugin UI** (`ui.html`)
   - Single-file HTML with inline CSS and JavaScript
   - Sends images to Python service via `fetch()` with base64-encoded payloads
   - Manages credit system with localStorage fallback
   - Displays pricing modal with Stripe payment links
   - Three pricing tiers with payment link URLs that must be updated after Stripe setup

3. **Python Service** (`python_service/main.py`)
   - FastAPI server on port 38543 (configurable via `PORT` env var)
   - Three core endpoints:
     - `POST /remove-background` - Auto mode (rembg)
     - `POST /remove-background-sam` - Interactive SAM mode
     - `POST /webhook` - Stripe webhook for license delivery
   - Optional features controlled by environment flags:
     - `ENABLE_REMBG=1` - Background removal (rembg library)
     - `ENABLE_SAM=1` - Interactive segmentation (requires 2.4GB model)
     - `ENABLE_STRIPE=1` - Monetization (Stripe + email delivery)

4. **Stripe Integration**
   - Webhook listens for `checkout.session.completed` events
   - Auto-generates 19-character license keys (format: `XXXXX-XXXXX-XXXXX-XX`)
   - Sends license via email using Gmail SMTP
   - In-memory license storage (production needs PostgreSQL)
   - Test keys work offline: `STARTER-20-TEST`, `PRO-50-TEST`, `BUSINESS-150-TEST`

## Development Commands

### Start the Python Service Locally

```bash
./start_service.sh
```

This script:
- Creates/activates virtual environment
- Installs dependencies from `python_service/requirements.txt`
- Sets environment variables (ENABLE_REMBG=1, ENABLE_SAM=1, ENABLE_STRIPE=1)
- Starts uvicorn on http://localhost:38543 with hot reload

### Manual Service Start (from project root)

```bash
cd python_service
source venv/bin/activate
uvicorn main:app --host 127.0.0.1 --port 38543 --reload
```

### Install Dependencies

```bash
cd python_service
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
```

### Download SAM Model (Optional, 2.4GB)

```bash
cd python_service
wget https://dl.fbaipublicfiles.com/segment_anything/sam_vit_h_4b8939.pth
```

### Test Service Health

```bash
curl http://localhost:38543/
# Returns: {"service": "Figma Background Remover", "version": "2.0.0", ...}
```

### Kill Service on Port 38543

```bash
lsof -t -i:38543 | xargs kill -9
```

### Test License Validation

```bash
# Use offline test keys (no service needed):
# STARTER-20-TEST    → 20 credits
# PRO-50-TEST        → 50 credits
# BUSINESS-150-TEST  → 150 credits
```

## Critical Implementation Details

### Figma Plugin Constraints

**No Standard Browser APIs**: The Figma plugin sandbox does NOT have:
- `btoa()`/`atob()` - Must implement manual base64 encoding (see lines 11-75 in code.js)
- `localStorage` - Use `figma.clientStorage` API instead
- `document` or `window` globals in code.js (only available in ui.html)

**Message Passing Protocol**: All communication between code.js and ui.html uses:
```javascript
// From UI to code.js
parent.postMessage({ pluginMessage: { type: 'MESSAGE_TYPE', payload: {...} } }, '*')

// From code.js to UI
figma.ui.postMessage({ type: 'MESSAGE_TYPE', data: {...} })
```

**Image Export Flow**:
1. User selects image nodes in Figma
2. `code.js` exports each node as PNG via `node.exportAsync({ format: 'PNG' })`
3. Converts Uint8Array to base64 string using manual encoder
4. Sends to UI via postMessage
5. UI sends base64 to Python service
6. Service returns processed image as base64
7. UI sends back to code.js
8. `code.js` converts base64 to Uint8Array and creates new `figma.createImage()`
9. Replaces original image fill while preserving `scaleMode`

### Python Service Architecture

**Feature Flags** (all default to 0/disabled):
- `ENABLE_REMBG=1` - Automatic background removal (requires rembg package)
- `ENABLE_SAM=1` - Interactive segmentation (requires PyTorch + 2.4GB checkpoint)
- `ENABLE_STRIPE=1` - Monetization (requires stripe package + email config)

**License Key System**:
- Format: `XXXXX-XXXXX-XXXXX-XX` (19 chars, uppercase alphanumeric)
- Stored in-memory dict: `license_keys[key] = {credits, email, product_id, used, ...}`
- Test keys with special prefix: `STARTER-*-TEST`, `PRO-*-TEST`, `BUSINESS-*-TEST`
- **Production requirement**: Replace in-memory storage with PostgreSQL/Redis

**Stripe Webhook Flow**:
1. Customer completes checkout on Stripe payment link
2. Stripe fires `checkout.session.completed` webhook
3. Service validates webhook signature using `STRIPE_WEBHOOK_SECRET`
4. Extracts `product_id` from session metadata
5. Maps product_id to credit amount via `PRODUCT_CREDITS` dict
6. Generates unique license key
7. Sends email via Gmail SMTP with license key
8. Stores license in database with `used=False`

**Product Configuration** (must match Stripe metadata):
```python
PRODUCT_CREDITS = {
    "prod_starter": 20,      # $2.99
    "prod_pro": 50,          # $4.99
    "prod_business": 150,    # $9.99
    "prod_basic_monthly": 50,     # $3.99/mo
    "prod_pro_monthly": 150,      # $9.99/mo
    "prod_business_monthly": 500, # $14.99/mo
}
```

### Credit System Flow

1. **Initial State**: Plugin loads, requests credits from `figma.clientStorage`
   - Default: 5 free credits if not set
2. **Usage**: Each background removal deducts 1 credit
3. **Purchase**: When out of credits, show pricing modal with Stripe payment links
4. **Activation**: User receives license key via email, enters in plugin
5. **Validation**: Plugin sends license to `/validate-license` endpoint
6. **Storage**: Credits added to `figma.clientStorage`, license marked as `used=True`

## Deployment

### Stripe Products Created

Six products exist in Stripe (test mode) with these IDs:

**One-Time Purchases:**
- Starter Pack: `prod_TGvG1shrtgkp4f` (price_1SKNRHHHYIFtqj2pZJlS859B) - $2.99, 20 credits
- Pro Pack: `prod_TGvIaTfw3xmtoJ` (price_1SKNYdHHYIFtqj2pmYf54HSn) - $4.99, 50 credits
- Business Pack: `prod_TGvPIwgcLX7RH2` (price_1SKNZUHHYIFtqj2p8hBRrLuc) - $9.99, 150 credits

**Monthly Subscriptions:**
- Basic Monthly: `prod_TGvQfuQnM41xxH` (price_1SKNa1HHYIFtqj2peOliyWCM) - $3.99/mo, 50 credits/mo
- Pro Monthly: `prod_TGvRpoDm4jQlBn` (price_1SKNaJHHYIFtqj2pvrV2GXPC) - $9.99/mo, 150 credits/mo
- Business Monthly: `prod_TGvRJJqJy2SZaV` (price_1SKNaYHHYIFtqj2prPGVSyA9) - $14.99/mo, 500 credits/mo

**Next Steps**:
1. Create payment links in Stripe Dashboard for each product
2. Update `ui.html` lines 857, 868, 878, 892, 905, 916 with actual payment link URLs
3. Deploy Python service to Railway/Render/Heroku
4. Configure webhook endpoint in Stripe Dashboard
5. Update `manifest.json` → `networkAccess.allowedDomains` with production domain

### Environment Variables (Production)

Required for Python service:

```bash
# Core Service
ENABLE_REMBG=1
ENABLE_SAM=1
ENABLE_STRIPE=1
PORT=38543

# Stripe
STRIPE_SECRET_KEY=sk_live_...
STRIPE_WEBHOOK_SECRET=whsec_...

# Email (Gmail)
EMAIL_ADDRESS=your-email@gmail.com
EMAIL_PASSWORD=your-16-char-app-password

# SAM Model
SAM_CHECKPOINT=sam_vit_h_4b8939.pth
SAM_MODEL_TYPE=vit_h

# Rembg Model (options: isnet-general-use, u2net, u2netp)
REMBG_MODEL=isnet-general-use
```

### Deployment Platforms

**Railway** (Recommended):
```bash
railway init
railway up
# Add env vars in dashboard
```

**Render**:
- Connect GitHub repo
- Root directory: `python_service`
- Build command: `pip install -r requirements.txt`
- Start command: `uvicorn main:app --host 0.0.0.0 --port $PORT`

**Heroku**:
```bash
heroku create
git subtree push --prefix python_service heroku main
heroku config:set ENABLE_REMBG=1 ENABLE_SAM=1 ENABLE_STRIPE=1
```

## Common Issues

### Service won't start
- **Symptom**: Port 38543 already in use
- **Fix**: `lsof -t -i:38543 | xargs kill -9 && ./start_service.sh`

### SAM mode not working
- **Symptom**: "SAM not enabled" error
- **Fix**: Download 2.4GB checkpoint: `wget https://dl.fbaipublicfiles.com/segment_anything/sam_vit_h_4b8939.pth`
- **Location**: Must be in `python_service/` directory

### License validation fails
- **Symptom**: "Invalid license key" despite correct entry
- **Fix**:
  1. Verify `ENABLE_STRIPE=1` in environment
  2. Test with offline keys first: `PRO-50-TEST`
  3. Check service logs for errors
  4. Verify network connectivity from plugin to service

### Images not replacing in Figma
- **Symptom**: Background removed but original image unchanged
- **Root cause**: Base64 encoding/decoding mismatch
- **Fix**: Ensure `uint8ToBase64()` and `base64ToUint8()` in code.js are working correctly

### Email not sending licenses
- **Symptom**: Purchase succeeds but no email received
- **Fix**:
  1. Use Gmail App Password (not regular password)
  2. Enable 2-factor authentication on Gmail
  3. Check `EMAIL_ADDRESS` and `EMAIL_PASSWORD` env vars
  4. Review service logs for SMTP errors

### Webhook not receiving events
- **Symptom**: Purchase completes but license not generated
- **Fix**:
  1. Verify webhook URL is publicly accessible (no localhost)
  2. Check `STRIPE_WEBHOOK_SECRET` matches Stripe Dashboard
  3. Review Stripe Dashboard → Webhooks → Events for errors
  4. Test webhook with Stripe CLI: `stripe listen --forward-to localhost:38543/webhook`

## File Reference

- **`code.js`** - Figma plugin main thread (image export, node manipulation)
- **`ui.html`** - Plugin UI (single file with inline CSS/JS, credit management, pricing modal)
- **`manifest.json`** - Figma plugin configuration (update `networkAccess.allowedDomains` for production)
- **`python_service/main.py`** - FastAPI service (background removal, SAM, Stripe webhooks)
- **`python_service/requirements.txt`** - Python dependencies
- **`start_service.sh`** - Service startup script with environment setup
- **`SETUP.md`** - Complete setup guide for local development and production
- **`DEPLOYMENT.md`** - Production deployment guide
- **`STRIPE_PRODUCTS.md`** - Stripe product configuration reference
- **`STRIPE_PRODUCTS_CREATED.md`** - Current Stripe product IDs and next steps

## Working with This Codebase

When adding features or fixing bugs:

1. **Plugin changes**: Edit `code.js` (main thread) or `ui.html` (UI thread)
   - Remember: No browser APIs in code.js, must use Figma API equivalents
   - Always test message passing between threads
   - Credits must sync with `figma.clientStorage`

2. **Backend changes**: Edit `python_service/main.py`
   - Restart service after changes (uvicorn auto-reloads with `--reload` flag)
   - Test with curl before testing in plugin
   - Feature flags control optional functionality

3. **Stripe changes**: Update product metadata in Stripe Dashboard
   - Ensure `PRODUCT_CREDITS` dict matches Stripe product metadata
   - Test webhooks with Stripe CLI before production
   - Always test with test mode first

4. **Testing workflow**:
   - Start service: `./start_service.sh`
   - Open Figma Desktop
   - Load plugin: Plugins → Development → Import plugin from manifest
   - Select image node and run plugin
   - Check service logs for errors
   - Verify credits deduct correctly
