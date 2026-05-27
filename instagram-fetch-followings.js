// import
require("dotenv").config();

const axios = require("axios");
const fs = require("fs");

// envs
const USER_ID = process.env.USER_ID;
const SESSION_ID = process.env.SESSION_ID;
const CSRFTOKEN = process.env.CSRFTOKEN;
const X_IG_APP_ID = process.env.X_IG_APP_ID;

const upperBoundFriends = 900;

// files
const OUTPUT_FILE = "followings.json";

async function fetchFollowing(maxId = null) {
  const response = await axios.get(
    `https://www.instagram.com/api/v1/friendships/${USER_ID}/following/`,
    {
      params: {
        count: 100,
        ...(maxId && { max_id: maxId }),
      },

      headers: {
        accept: "*/*",

        "user-agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/148.0.0.0 Safari/537.36",

        "x-csrftoken": CSRFTOKEN,
        "x-ig-app-id": X_IG_APP_ID,
        "x-requested-with": "XMLHttpRequest",

        cookie: [
          `sessionid=${SESSION_ID}`,
          `csrftoken=${CSRFTOKEN}`,
          `ds_user_id=${USER_ID}`,
        ].join("; "),
      },
    },
  );

  return response.data;
}

async function main() {
  let allUsers = [];
  let nextMaxId = null;

  for (
    let i = 0;
    i < Math.ceil(upperBoundFriends / 100);
    i++
  ) {
    try {
      console.log(`\n=== REQUEST ${i + 1} ===`);

      const data = await fetchFollowing(nextMaxId);

      // keep only users array
      allUsers.push(...data.users);

      fs.writeFileSync(
        OUTPUT_FILE,
        JSON.stringify(allUsers, null, 2)
      );

      console.log(
        `Saved ${allUsers.length} users`
      );

      nextMaxId = data.next_max_id;

      console.log("next_max_id:", nextMaxId);

      // stop if no more pages
      if (!data.has_more || !nextMaxId) {
        console.log("No more pages.");
        break;
      }

      // anti-rate-limit delay
      await new Promise((resolve) =>
        setTimeout(resolve, 2000)
      );
    } catch (err) {
      console.log("\nERROR DETECTED");

      if (err.response) {
        console.log(
          "STATUS:",
          err.response.status
        );

        console.log(
          JSON.stringify(
            err.response.data,
            null,
            2
          )
        );
      } else {
        console.log(err.message);
      }

      // stop loop on error
      break;
    }
  }

  console.log("\nDONE");
}

main();
