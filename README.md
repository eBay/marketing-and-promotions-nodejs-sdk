# Marketing and Promotions Node.js SDK

TypeScript client for eBay marketing campaigns and recommendations.

## Requirements

- Node.js 18 or later
- An eBay user access token for the APIs you call

## Installation

From a checkout of this repository:

```bash
npm install
npm run build
```

## Usage

```typescript
import { MarketingAndPromotionsClient } from "@ebay/marketing-and-promotions-nodejs-sdk";

const client = new MarketingAndPromotionsClient({
  accessToken: process.env.EBAY_ACCESS_TOKEN,
});
```

The facade exposes `client.marketing`, `client.recommendation`. Pass the token at runtime. Do not commit it.

## Support

Questions and defects can be reported through this repository's issue tracker.

## License

This project is licensed under the Apache License, Version 2.0. See [LICENSE](LICENSE).
