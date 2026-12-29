# GoSpotGuide ভিডিও বট

GoSpotGuide Studio (gospotguide.com/studio) থেকে চাপ দিলে এই বট ভিডিও বানায়, সাইটের নিজের তথ্য থেকে:
- **সৌদি আরবের ইতিহাস** — ইংরেজি ভয়েস, গ্রাফিক্স আর ম্যাপ অ্যানিমেশন
- **একটা স্পটের ভিডিও** — ইতিহাস, বর্তমান অবস্থা, কখন ও কীভাবে যাবেন

প্রতিবার দেয়: YouTube ভিডিও (16:9), Short (9:16), থাম্বনেইল, সাবটাইটেল (.srt), YouTube-এর টাইটেল/বিবরণ/ট্যাগ।
কোড আর তথ্য থাকে সাইটের repo-তে (`nurmohammad0419/TouristsGuide` → `tools/video/`); এই repo-তে শুধু কাজের নিয়ম।

## ইস্যু থেকে চালাতে (Studio ছাড়াও)
```
title: Hegra
job: spot
spot: hegra
format: both
voice: george
speed: 1.2
photos: all
media: none
```
`job: history` দিলে ইতিহাসের ভিডিও (`country: turkey` বা `country: uae` দিলে ওই দেশের, না দিলে সৌদি আরবের)। আবার চালাতে কমেন্টে লিখুন `আবার`।

`photos: 1,3` = স্পটের পেজের ১ ও ৩ নম্বর ছবি। `media:` Studio নিজে লেখে, আপলোড করা ছবি-ভিডিওর জন্য।

বট কোথাও আপলোড বা পোস্ট করে না। Studio থেকে নামিয়ে নিজে YouTube-এ দিন।
খরচ: GitHub Actions-এর ফ্রি মিনিট (একটা ভিডিও ≈ ১০–১৫ মিনিট)। কোনো পেইড সার্ভিস নেই।
