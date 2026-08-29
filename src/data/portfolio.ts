import vishnu from "@/assets/editor-vishnu.jpg";
import basheer from "@/assets/editor-basheer.jpg";
import sreeram from "@/assets/editor-sreeram.png";

/* =========================================================
EDITOR TYPE
========================================================= */

export type EditorVideo = {
  title: string;
  url: string;
};

export type Editor = {
  name: string;
  role: string;
  portrait: string;
  description: string;
  slug: string;
  videos: EditorVideo[];
};

/* =========================================================
EDITORS
========================================================= */

export const EDITORS: Editor[] = [
  /* =========================================================
     VISHNU
  ========================================================= */

  {
    name: "Vishnu",
    role: "Video Editor",
    portrait: vishnu,
    description:
      "Dynamic edits with engaging transitions, clean motion and content-first storytelling.",
    slug: "vishnu",

    videos: [
      {
        title: "Belson — Voice Over Video",
        url: "https://drive.google.com/file/d/1rcqvXRkTimcH0dC6iP6llVAPV7DYKTSO/preview",
      },
      {
        title: "Podcast Promo",
        url: "https://drive.google.com/file/d/1_06eoR7-FrOmCHZgmIYqRWaVuwd8izWR/preview",
      },
      {
        title: "TNPSC Academy — Personal Branding",
        url: "https://drive.google.com/file/d/1W6530pESU6FXTLv-pLaiymMlJKkfiRSl/preview",
      },
      {
        title: "Personal Branding",
        url: "https://drive.google.com/file/d/1ZimJj-WnRSQJnqH3ROAiVLvjTNyyJTWB/preview",
      },
      {
        title: "Belson — Personal Branding",
        url: "https://drive.google.com/file/d/1odJPTcOsxxI95eaN3WsX1m6jvIivVUGH/preview",
      },
      {
        title: "The Orgo — Personal Branding",
        url: "https://drive.google.com/file/d/1p8FP7oAsk3rRv-gugJ4wSI-5Wkuuyj4y/preview",
      },
      {
        title: "Motion Graphics — Vysai Digital Media",
        url: "https://drive.google.com/file/d/1IN5G5xEibhggBjXm_CahqaWpI-7LypDh/preview",
      },
      {
        title: "Motion Graphics — Apple Brand",
        url: "https://drive.google.com/file/d/1eMoYahFlf_pIFLAxLG5qF55jjairs_tj/preview",
      },
      {
        title: "Long Form Edit — Vignesh (Content Creator)",
        url: "https://drive.google.com/file/d/1BeElkEiGU89cM-4m6v7p9c5R8P83m7uG/preview",
      },
    ],
  },

  /* =========================================================
     BASHEER
  ========================================================= */

  {
    name: "Basheer",
    role: "Video Editor",
    portrait: basheer,
    description:
      "Creative video editor specializing in trending reels, voice-over storytelling, personal branding content, podcast promos and long-form edits.",
    slug: "basheer",

    videos: [
      // ================= TRENDING & OTHER REELS =================

      {
        title: "Trending Reel 01",
        url: "https://drive.google.com/file/d/1MOC2rq2fi7h2vm5avzVSdT7fxUWizssb/preview",
      },
      {
        title: "Trending Reel 02",
        url: "https://drive.google.com/file/d/1TxiOKz1PJry2RrSwxFvzll8nLoLmIHEY/preview",
      },
      {
        title: "Trending Reel 03",
        url: "https://drive.google.com/file/d/17Y2KU690aUXFqu0kkewsSoxr_eMg4nJF/preview",
      },
      {
        title: "Trending Reel 04",
        url: "https://drive.google.com/file/d/1TEMq8Ec79mUKMjg8ey0gw-P8qDCpnQIN/preview",
      },
      {
        title: "Trending Reel 05",
        url: "https://drive.google.com/file/d/1Xquo9_UmMFX2Spd2rSegd8jFVyAbtUWE/preview",
      },
      {
        title: "Trending Reel 06",
        url: "https://drive.google.com/file/d/18xALULZjh8nsyF2pcjQSBTddyCXRgtfN/preview",
      },

      // ================= SHORT FORM VOICE OVER =================

      {
        title: "Voice Over Reel 01",
        url: "https://drive.google.com/file/d/1mGyJ-fR-xYEOtgiGSAOz2aWO3fdxkskz/preview",
      },
      {
        title: "Voice Over Reel 02",
        url: "https://drive.google.com/file/d/1g1UTz7KCa6fQT1m9vwEgc1hH3byL9Gq6/preview",
      },
      {
        title: "Voice Over Reel 03",
        url: "https://drive.google.com/file/d/1e2gO_lDJcc8NtXglbfYverSxoQPnluyk/preview",
      },
      {
        title: "Voice Over Reel 04",
        url: "https://drive.google.com/file/d/1rqM2E-WJjX2ho5wE9hl9BlroaegCmTFG/preview",
      },
      {
        title: "Voice Over Reel 05",
        url: "https://drive.google.com/file/d/1-GffB4Siz8Npyh6jYeG0QOyfJJe96jPM/preview",
      },

      // ================= PERSONAL BRANDING =================

      {
        title: "Personal Branding 01",
        url: "https://drive.google.com/file/d/1-HSwrWDHKyQyBWZEva9CKfucL1IMra94/preview",
      },
      {
        title: "Personal Branding 02",
        url: "https://drive.google.com/file/d/1FCo659bC-R5dpXgJzilQZF9qOf0v2d9O/preview",
      },
      {
        title: "Personal Branding 03",
        url: "https://drive.google.com/file/d/1Hsa-uO9OqZ9T77lMl4vxv-8LjyZzEW2C/preview",
      },
      {
        title: "Personal Branding 04",
        url: "https://drive.google.com/file/d/17lVcMlEznyvyM-MRHi6ylCjELNl7uBin/preview",
      },
      {
        title: "Personal Branding 05",
        url: "https://drive.google.com/file/d/13Ovih9eIQbyrLDIgKUlJ1QK-0gzK6zdO/preview",
      },
      {
        title: "Personal Branding 06",
        url: "https://drive.google.com/file/d/1b6OvECpHbusTV8JWP-F-HPFuKVJIHhat/preview",
      },
      {
        title: "Personal Branding 07",
        url: "https://drive.google.com/file/d/1ZO1CDG7owZ2JcoFZOKGNRAuUZCoDY7ng/preview",
      },
      {
        title: "Personal Branding 08",
        url: "https://drive.google.com/file/d/1mLPmElRrSiuWbQBnBcDs1cFxqrxcZa_z/preview",
      },
      {
        title: "Personal Branding 09",
        url: "https://drive.google.com/file/d/12uZJc5qHQOiCEgBEVIiEWgzGpv65ucOd/preview",
      },
      {
        title: "Personal Branding 10",
        url: "https://drive.google.com/file/d/1EjWzWJnc8nUV2TLptOn2m0yGSaxsa83_/preview",
      },
      {
        title: "Personal Branding 11",
        url: "https://drive.google.com/file/d/1K-vmMilFKY8fLg9qL73FTLyXS7zte5u4/preview",
      },
      {
        title: "Personal Branding 12",
        url: "https://drive.google.com/file/d/1WNJVr1MRGpPaLl9qIPMMMDtzdkfz8oxB/preview",
      },
      {
        title: "Personal Branding 13",
        url: "https://drive.google.com/file/d/11BYd5nRWhK-Mfl5Os3H45oosM_XmUqGM/preview",
      },

      // ================= PODCAST PROMOS =================

      {
        title: "Podcast Promo 01",
        url: "https://drive.google.com/file/d/1BDf1dLnjNGSYUj9-jPoLAXsroLMrfhZl/preview",
      },
      {
        title: "Podcast Promo 02",
        url: "https://drive.google.com/file/d/1V1_uyKqZPumM4smxjh9YYxGtP-K7iDh3/preview",
      },
      {
        title: "Podcast Promo 03",
        url: "https://drive.google.com/file/d/1LRcp-qH_bbdMQoAJkjplCak2EHLjFZyc/preview",
      },

      // ================= LONG FORM EDITS =================

      {
        title: "Long Form Edit 01",
        url: "https://drive.google.com/file/d/18MD9z1VtISi8vfSjfeffP4xEailGmW7z/preview",
      },
      {
        title: "Long Form Edit 02",
        url: "https://drive.google.com/file/d/1Wchs1Ye64ckaoNkYzg-xSuMyzrnA3afR/preview",
      },
      {
        title: "Long Form Edit 03",
        url: "https://drive.google.com/file/d/1gJPM8FdrynnlbHutUC-a_N7qkTEwAZI1/preview",
      },
      {
        title: "Long Form Edit 04",
        url: "https://drive.google.com/file/d/13r_PbZnYa8KAOK_QZGGevGPrAuVTp3_r/preview",
      },
      {
        title: "Long Form Edit 05",
        url: "https://drive.google.com/file/d/1p9L7LmwLznQXiFF4Rv4ZbUNeM1VqrqgG/preview",
      },
      {
        title: "Long Form Edit 06",
        url: "https://drive.google.com/file/d/1ZEtXxGnnEfirYXrdhJbyBpBrqYFaVuMa/preview",
      },
    ],
  },

  /* =========================================================
     SREERAM
  ========================================================= */

  {
    name: "Sreeram",
    role: "Video Editor",
    portrait: sreeram,
    description:
      "Cinematic and social-first edits designed to make every frame feel intentional.",
    slug: "sreeram",

    videos: [
      {
        title: "Mashup Video 1",
        url: "https://drive.google.com/file/d/1BeElkEiGU89cM-4m6v7p9c5R8P83m7uG/preview",
      },
      {
        title: "Mashup Video 2",
        url: "https://drive.google.com/file/d/13en58PeaAGRydTJk7RBBCwyzfN7qBuKo/preview",
      },
      {
        title: "Mashup Video 3",
        url: "https://drive.google.com/file/d/1VL3z3LsM3X4TVzS7_GCNHwYfhffZgVZf/preview",
      },
      {
        title: "Mashup Video 4",
        url: "https://drive.google.com/file/d/1_65kkEXHMN3n57itQDHdcwmvwPeBYGdI/preview",
      },
      {
        title: "Mashup Video 5",
        url: "https://drive.google.com/file/d/1GEKjEnYWlrDtx5vmRu2hEaRoWbmhPyWM/preview",
      },
      {
        title: "Movie Title Card",
        url: "https://drive.google.com/file/d/1l3fOBObhoGZNP4pazCk0ByEHqIFVXoII/preview",
      },
      {
        title: "Logo Reveal — Oh My Kulfi",
        url: "https://drive.google.com/file/d/1mYOv1jWvwcdJjiOyxwuXcxE8ojvfuRSt/preview",
      },
      {
        title: "Logo Reveal — Little Bothi",
        url: "https://drive.google.com/file/d/1KYMVp-GKzPKRjqYar7Y5dSi7oID0KbWG/preview",
      },
      {
        title: "Logo Reveal — Bright Brains",
        url: "https://drive.google.com/file/d/1GrhpPd7tkhnwpJftunQUkKIzKDu4qiHZ/preview",
      },
      {
        title: "Logo Reveal — Brainiacs",
        url: "https://drive.google.com/file/d/1Vs2RAoZBqm9YYA0Sf70j4jzNqb8vlRlG/preview",
      },
      {
        title: "Caption Based Edit",
        url: "https://drive.google.com/file/d/1TGyrr_v3X0oO3aSWprRHmXx5zBXk1IiC/preview",
      },
      {
        title: "Caption Based Edit",
        url: "https://drive.google.com/file/d/1oTnbHjW-4g1NjhIFS9VWezl3O7F39nB8/preview",
      },
      {
        title: "Caption Based Edit",
        url: "https://drive.google.com/file/d/1wP2LrMtf_AxQOF5INPASipmesBxDRFmR/preview",
      },
      {
        title: "Caption Based Edit",
        url: "https://drive.google.com/file/d/1cnvXYffD7EwWWB3IuTOM1tnwxL8eYIkg/preview",
      },
      {
        title: "Reel for Brainiacs",
        url: "https://drive.google.com/file/d/1tcpoJpGnslCRBWIrbkirMOuXAd0dX8fm/preview",
      },
      {
        title: "Reel for Brainiacs",
        url: "https://drive.google.com/file/d/1n4LeNe-SX-Ly8cBvOsArAXTbycSSleJL/preview",
      },
      {
        title: "Reel for Brainiacs",
        url: "https://drive.google.com/file/d/1BtdS-9hvuX-qaEEMVVwi1vpFhk2u_AF7/preview",
      },
      {
        title: "Reel for Brainiacs",
        url: "https://drive.google.com/file/d/1N4wLSDu9NqILmNYYttS1irPYka6G2KHQ/preview",
      },
      {
        title: "Reel for Brainiacs",
        url: "https://drive.google.com/file/d/1eIz0Rq1_rr_RASrS-q1C8FoAYGaVZa1S/preview",
      },
      {
        title: "Reel for Brainiacs",
        url: "https://drive.google.com/file/d/1xVxMcpGyn-4AJQqj0sbanHbWM4cocKLX/preview",
      },
      {
        title: "Reel for Brainiacs",
        url: "https://drive.google.com/file/d/17I8qDXGLl2A9OmsDF1mN7-fWO2ReRDBO/preview",
      },
      {
        title: "Reel for Brainiacs",
        url: "https://drive.google.com/file/d/1nXQqAMlqNCn1o0YL1ZNBxRg-4ZmTCAk9/preview",
      },
    ],
  },
];