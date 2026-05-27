const fs = require("fs");

// load files
const followers = JSON.parse(
  fs.readFileSync("followers.json", "utf8")
);

const followings = JSON.parse(
  fs.readFileSync("followings.json", "utf8")
);

// convert followers usernames into Set
const followerUsernames = new Set(
  followers.map((user) =>
    user.username.toLowerCase()
  )
);

// find users you follow
// but they don't follow you back
const notFollowingBack = followings.filter(
  (user) =>
    !followerUsernames.has(
      user.username.toLowerCase()
    )
);

// print usernames
console.log(
  "\n=== NOT FOLLOWING YOU BACK ===\n"
);

notFollowingBack.forEach((user, index) => {
  console.log(`${index + 1}. ${user.username}`);
});

console.log(
  `\nTotal: ${notFollowingBack.length}`
);

// save result
fs.writeFileSync(
  "not-following-back.json",
  JSON.stringify(notFollowingBack, null, 2)
);

console.log(
  "\nSaved to not-following-back.json"
);