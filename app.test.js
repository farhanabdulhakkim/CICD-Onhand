const add = require('./app');

console.log("Testing add(2, 3)...");

if (add(2, 3) === 5) {
    console.log("✅ TEST PASSED!");
    process.exit(0); // 0 tells the pipeline everything is successful
} else {
    console.log("❌ TEST FAILED!");
    process.exit(1); // 1 tells the pipeline something broke
}