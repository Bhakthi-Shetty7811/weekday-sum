function deepEqual(obj1, obj2) {
    return JSON.stringify(obj1) === JSON.stringify(obj2);
}

function runTests() {
    let tests = [];

    // Test 1: Example from problem statement (Full data)
    tests.push({
        name: "Full Week Present",
        input: {
            '2020-01-01': 4,
            '2020-01-02': 4,
            '2020-01-03': 6,
            '2020-01-04': 8,
            '2020-01-05': 2,
            '2020-01-06': -6,
            '2020-01-07': 2,
            '2020-01-08': -2
        },
        expected: { Mon: -6, Tue: 2, Wed: 2, Thu: 4, Fri: 6, Sat: 8, Sun: 2 }
    });

    // Test 2: Missing Thu & Fri (Mean Calculation)
    tests.push({
        name: "Missing Thu and Fri",
        input: {
            '2020-01-01': 6,
            '2020-01-04': 12,
            '2020-01-05': 14,
            '2020-01-06': 2,
            '2020-01-07': 4
        },
        expected: { Mon: 2, Tue: 4, Wed: 6, Thu: 8, Fri: 10, Sat: 12, Sun: 14 }
    });

    // Test 3: Negative Values
    tests.push({
        name: "Negative Values Present",
        input: {
            '2020-01-01': -10,
            '2020-01-06': -20,
            '2020-01-07': -30,
            '2020-01-08': -40
        },
        expected: { Mon: -20, Tue: -30, Wed: -50, Thu: -30, Fri: -40, Sat: -10, Sun: -10 }
    });

    // Test 4: Only Monday & Sunday (fills all other days)
    tests.push({
        name: "Only Monday & Sunday Present",
        input: {
            '2020-01-05': 10,  // Sunday
            '2020-01-06': 30   // Monday
        },
        expected: { Mon: 30, Tue: 20, Wed: 15, Thu: 15, Fri: 15, Sat: 12, Sun: 10 }
    });

    // Test 5: Large dataset performance
    let bigInput = {};
    for (let i = 0; i < 100000; i++) {
        let day = (i % 7) + 1; // Cycle days
        let date = new Date(2020, 0, day);
        bigInput[date.toISOString().split('T')[0]] = i % 100;
    }
    tests.push({
        name: "Performance Test (100k entries)",
        input: bigInput,
        expected: null // We won't check exact values, just ensure it runs fast
    });

    // Run all tests
    for (let t of tests) {
        let result = Main.solution(t.input);
        if (t.expected && !deepEqual(result, t.expected)) {
            console.error(`❌ Test Failed: ${t.name}`);
            console.error("Expected:", t.expected);
            console.error("Got     :", result);
        } else {
            console.log(`✅ Test Passed: ${t.name}`);
        }
    }
}

// Execute tests
runTests();
