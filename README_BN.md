# Family Video Studio (GitHub + Render)

বাংলা UI-সহ একটি starter web app। এটি পারিবারিক ছবি preview করে এবং Cloud Render/AI video tool-এর জন্য identity-preservation prompt তৈরি করে।

## ফিচার
- ছবি নির্বাচন ও browser preview
- Family Cinematic Movie, Father & Son, Family Moments ইত্যাদি prompt style
- 10/30/60 seconds, 9:16 বা 16:9, Low/Subtle motion
- Prompt copy
- Render API integration-এর placeholder endpoint

## গুরুত্বপূর্ণ সীমাবদ্ধতা
এই repository এখনই AI video render করে না। বাস্তবে ভিডিও তৈরি করতে Cloud Render বা অন্য provider-এর API access, API key এবং তাদের নির্দিষ্ট request/response format প্রয়োজন। `server.js`-এর `/api/generate` endpoint-এ provider-এর official API documentation অনুযায়ী integration করতে হবে। কোনো API key frontend-এ রাখবেন না; Render-এর Environment Variables-এ রাখবেন।

AI video-তে 100% face identity guarantee করা যায় না। Low motion ও reference image ব্যবহার মুখের পরিবর্তনের ঝুঁকি কমাতে সাহায্য করতে পারে।

## লোকাল রান
Node.js 18+ লাগবে।

```bash
npm install
npm start
```
তারপর `http://localhost:3000` খুলুন।

## GitHub-এ আপলোড
1. ZIP extract করুন।
2. GitHub-এ নতুন repository তৈরি করুন।
3. এই folder-এর সব file repository-তে upload/commit করুন।
4. `package.json`, `server.js`, `public/`, `render.yaml` যেন repository root-এ থাকে।

## Render deploy
1. Render dashboard-এ New > Web Service নির্বাচন করুন।
2. GitHub repository connect করুন।
3. Build Command: `npm install`
4. Start Command: `npm start`
5. Deploy করুন।

`VIDEO_API_URL` ও `VIDEO_API_KEY` শুধু তখনই Render Environment Variables-এ দিন, যখন নির্দিষ্ট provider-এর API integration server.js-এ যুক্ত করা হবে। শুধু এই variables বসালেই API integration সম্পন্ন হয় না।
