const fs = require('fs');
const path = require('path');

// Mocking simulateAudit logic to test parsing
const testParsing = (csvContent) => {
    console.log("[ TESTER ] > Verifying JS CSV parsing logic...");
    const lines = csvContent.trim().split(/\r?\n/);
    const headers = lines[0].split(',').map(h => h.trim());

    const sampleData = lines.slice(1).map(line => {
        const values = line.match(/(".*?"|[^",\s]+)(?=\s*,|\s*$)/g) || line.split(',');
        const entry = {};
        headers.forEach((header, index) => {
            let value = (values[index] || "").replace(/^"|"$/g, '').trim();
            if (header === 'Revenue') value = parseFloat(value.replace(/[$,]/g, '')) || 0;
            entry[header] = value;
        });
        return entry;
    });

    const closed = sampleData.filter(d => (d.Deal_Status || "").toLowerCase() === 'closed');
    const totalClosed = closed.reduce((acc, curr) => acc + curr.Revenue, 0);

    return { totalClosed, count: sampleData.length };
};

// Test Case 1: Standard
const case1 = `Representative,Revenue,Deal_Status
Agent_A,1000,Closed
Agent_B,2000,Pending`;
const res1 = testParsing(case1);
console.log(`Case 1 (Standard): ${res1.totalClosed === 1000 ? 'PASSED' : 'FAILED'} (Got ${res1.totalClosed})`);

// Test Case 2: Quoted Values and Currencies
const case2 = `Representative,Revenue,Deal_Status
"Agent, Special", "$1,500.00", "closed"
"Agent, Normal", 500, "Pending"`;
const res2 = testParsing(case2);
console.log(`Case 2 (Quoted/Currency): ${res2.totalClosed === 1500 ? 'PASSED' : 'FAILED'} (Got ${res2.totalClosed})`);

if (res1.totalClosed === 1000 && res2.totalClosed === 1500) {
    console.log("\n[ TESTER ] > ✅ ALL JS LOGIC TESTS PASSED.");
} else {
    console.log("\n[ TESTER ] > ❌ SOME TESTS FAILED.");
    process.exit(1);
}
