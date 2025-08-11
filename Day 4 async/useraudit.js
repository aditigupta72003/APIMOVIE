// async function randomUserAudit(results = 200) {
//   const res = await fetch(`https://randomuser.me/api/?results=${results}&nat=us,gb,ca,au,in`);
//   const data = await res.json();
//   const users = data.results;

//   let validCount = 0;
//   let rejectedCount = 0;
//   let duplicates = 0;

//   const seen = new Set();
//   const domainMap = {};
//   const countryMap = {};

//   for (const user of users) {
//     const first = user.name?.first || "";
//     const last = user.name?.last || "";
//     const dob = user.dob?.date || "";
//     const postcode = user.location?.postcode;
//     const phoneRaw = user.phone || "";
//     const phone = phoneRaw.replace(/\D/g, "");
//     const email = (user.email || "").toLowerCase();
//     const domain = email.split("@")[1] || "";
//     const country = user.nat || user.location?.country || "Unknown";

//     if (!postcode || phone.length < 7) {
//       rejectedCount++;
//       continue;
//     }

//     const key = `${first}${last}${dob.slice(0, 10)}`;
//     if (seen.has(key)) {
//       duplicates++;
//       continue;
//     }

//     seen.add(key);
//     validCount++;

//     domainMap[domain] = (domainMap[domain] || 0) + 1;
//     countryMap[country] = (countryMap[country] || 0) + 1;
//   }

//   const total = validCount;
//   const countryPct = {};
//   for (const country in countryMap) {
//     countryPct[country] = Number(((countryMap[country] / total) * 100).toFixed(2));
//   }

//   const topDomains = Object.entries(domainMap)
//     .map(([domain, count]) => ({ domain, count }))
//     .sort((a, b) => b.count - a.count)
//     .slice(0, 5);

//   return {
//     validCount,
//     rejectedCount,
//     duplicates,
//     countryPct,
//     topDomains
//   };
// }

// randomUserAudit().then(console.log);


// html hello world how  rr u
