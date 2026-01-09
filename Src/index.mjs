// Importing database functions. DO NOT MODIFY THIS LINE.
import { central, db1, db2, db3, vault } from "./databases.mjs";

async function getUserData(id) {
  let emp = {};

  const dbs = {
    db1: db1,
    db2: db2,
    db3: db3,
  };

  try {
    const currentDB = await central(id);

    let basicData = await dbs[currentDB](id);

    let vaultData = await vault(id);

    console.log({ id, ...basicData, ...vaultData });
  } catch (err) {
    console.error(`error: ${err.message}`);
  }
}

console.log(getUserData(2));

// Central is a directory that tells us which database to use for a given user ID.
// Db1, db2, and db3 are databases that return basic user information.
// Vault is a secure database that returns personal user information.

// async function getUserData(id) {
//   const dbs = {
//     db1,
//     db2,
//     db3,
//   };

//   try {
//     // 1. Ask central which database to use
//     const dbName = await central(id);

//     // 2. Get basic user info from the correct database
//     let basicData;
//     try {
//       basicData = await dbs[dbName](id);
//     } catch (error) {
//       return Promise.reject(`Error accessing ${dbName}`);
//     }

//     // 3. Get personal data from the vault
//     const personalData = await vault(id);

//     // 4. Combine everything into one object
//     return {
//       id,
//       name: personalData.name,
//       username: basicData.username,
//       email: personalData.email,
//       address: personalData.address,
//       phone: personalData.phone,
//       website: basicData.website,
//       company: basicData.company,
//     };
//   } catch (error) {
//     return Promise.reject(error);
//   }
// }
