// import
require("dotenv").config();

const axios = require("axios");
const fs = require("fs");

// envs
const USER_ID = process.env.USER_ID;
const SESSION_ID = process.env.SESSION_ID;
const CSRFTOKEN = process.env.CSRFTOKEN;
const X_IG_APP_ID = process.env.X_IG_APP_ID;

const upperBoundFollowers = 1200;

// files
const OUTPUT_FILE = "followers.json";

async function fetchFollowers(maxId = null) {
  const response = await axios.get(
    `https://www.instagram.com/api/v1/friendships/${USER_ID}/followers/`,
    {
      params: {
        count: 25,
        search_surface: "follow_list_page",
        ...(maxId && { max_id: maxId }),
      },

      headers: {
        accept: "*/*",

        "user-agent":
          "Mozilla/5.0 (Linux; Android 6.0; Nexus 5 Build/MRA58N) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/148.0.0.0 Mobile Safari/537.36 Edg/148.0.0.0",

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
    i < Math.ceil(upperBoundFollowers / 25);
    i++
  ) {
    try {
      console.log(`\n=== REQUEST ${i + 1} ===`);

      const data = await fetchFollowers(nextMaxId);

      // keep only users array
      allUsers.push(...data.users);

      fs.writeFileSync(
        OUTPUT_FILE,
        JSON.stringify(allUsers, null, 2)
      );

      console.log(
        `Saved ${allUsers.length} followers`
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
