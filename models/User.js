import { Schema, model } from "mongoose";
import { hash, compare } from "bcryptjs";

const userSchema = new Schema({
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  refreshToken: { type: String }, // store refresh token per user
});

userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  this.password = await hash(this.password, 10);
  next();
});

userSchema.methods.comparePassword = function (password) {
  return compare(password, this.password);
};

export default model("User", userSchema);


///////
// Great question!

// ### 🔐 Understanding `bcrypt` Salt Rounds and How `compare()` Works

// You're using this:

// ```js
// await hash(this.password, 10); // hash with saltRounds = 10
// ```

// And later comparing:

// ```js
// compare(password, this.password);
// ```

// Now let's break it down from beginner → deep.

// ---

// ### 🧠 Beginner Explanation: Does `.compare()` Care About Salt Rounds?

// > ❓ "What if the password was hashed using 15 or 20 salt rounds? Will `compare()` still work?"

// **Yes**, it will still work **automatically**, regardless of the salt rounds used. Here's why:

// ---

// ### 🔍 How `bcrypt.compare()` Actually Works

// The stored password looks something like this:

// ```
// $2b$10$KZ92VJCeCU1QuIjFqlCRqONhbjssjMxXnPg... (etc.)
// ```

// This string includes:

// * **Algorithm Version (`$2b$`)**
// * **Salt Rounds (`10`)**
// * **Salt and Final Hashed Value**

// So when you do:

// ```js
// compare(plainPassword, storedHashedPassword)
// ```

// `bcrypt` reads the **salt and rounds from the stored hash itself**.

// ➡️ **You don’t need to provide the salt or rounds again.**

// ---

// ### 🧪 Example:

// Let’s say you saved a password like this:

// ```js
// hash('hello123', 15); // hashed with 15 salt rounds
// ```

// Even if you used:

// ```js
// compare('hello123', storedPassword); // Works perfectly
// ```

// 🔁 Because the hash stores the salt **and** the number of rounds internally.

// ---

// ### ✅ Summary Checklist

// | Concern                           | Explanation                                                     |
// | --------------------------------- | --------------------------------------------------------------- |
// | Compare uses wrong salt?          | ❌ No. It reads the correct salt and rounds from the stored hash |
// | Can you change salt rounds later? | ✅ Yes, but only affects **newly hashed passwords**              |
// | Old users hashed with 10 rounds?  | ✅ Will still be compared correctly                              |
// | Need to store salt separately?    | ❌ Not in bcrypt. It’s already in the hash string                |

// ---

// ### 🧠 Best Practices

// 1. Use at least `10` salt rounds (12–14 is better for sensitive data).
// 2. If you want to upgrade to `15`, do it like:

//    * When a user logs in and matches the old hash, rehash with `15` and store again.
// 3. Store only the hashed string, no need to store salt separately.

// ---

// Would you like me to draw or show the structure of a bcrypt hash visually? Or explain how you can migrate all existing 10-round hashes to 15-round ones gradually?
