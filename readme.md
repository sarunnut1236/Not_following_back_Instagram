# Who doesn't follow you back on Instagram??

Run with:

```txt
bun version 1.3.10
```

---

# Setup

Fill in your `.env` variables.


```env
USER_ID = Can find from cookies.
SESSION_ID = Can find from cookies.
CSRFTOKEN = Can find from cookies.
X_IG_APP_ID =
```

---

# How to Find Environment Variables

Can find in Instagram website.

## X_IG_APP_ID

Can find from:

```txt
Inspection Tab -> Network
```

You must find some endpoint fetching request that has this header:

```txt
X-Ig-App-Id
```

---

# Run Scripts

## Run List All Followings

```bash
bun ./instagram-fetch-followings.js
```

It'll be dumped to:

```txt
followings.json
```

---

## Run List All Followers

```bash
bun ./instagram-fetch-followers.js
```

It'll be dumped to:

```txt
followers.json
```

---

## Compare Lists and Find Who Doesn't Follow You Back

```bash
bun ./instagram-not-following-back.js
```

It'll be dumped to:

```txt
not-following-back.json
```

---
# Limiting
don't forget to check your upperBoundFollowers and upperBoundFriends if you have more followers than the limit.