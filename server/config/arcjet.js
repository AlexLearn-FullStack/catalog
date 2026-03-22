import arcjet, { tokenBucket, shield, detectBot } from "@arcjet/node";
import { ARCJET_KEY, ARCJET_ENV } from "../config/env.js";


const aj = arcjet({
  key: ARCJET_KEY,
  characteristics: ["ip.src"],
  rules: [
    // shield -> sql injections, xss, CRSF attacks
    shield({ mode: "LIVE" }),
    detectBot({
      mode: "LIVE",
      allow: [
        "CATEGORY:SEARCH_ENGINE"
      ]
    }),
    tokenBucket({
      mode: "LIVE",
      refillRate: 5,
      interval: 10,
      capacity: 10
    })
  ]
})


export default aj;