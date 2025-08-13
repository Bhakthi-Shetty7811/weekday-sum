# Weekday Sum Calculator

## 📌 Problem Statement
Given a dictionary where each key is a date in `YYYY-MM-DD` format and its value is an integer, return a new dictionary where:
- The **key** is a weekday name (`Mon` to `Sun`).
- The **value** is the sum of all integers for that weekday.

If a weekday is missing in the input:
- Fill its value as the **mean of the nearest previous and next available day’s values**.

---

## 📝 Example

### **Example 1: Full Data**
**Input:**
```javascript
{
  '2020-01-01': 4,
  '2020-01-02': 4,
  '2020-01-03': 6,
  '2020-01-04': 8,
  '2020-01-05': 2,
  '2020-01-06': -6,
  '2020-01-07': 2,
  '2020-01-08': -2
}
````

**Output:**

```javascript
{
  Mon: -6,
  Tue: 2,
  Wed: 2,
  Thu: 4,
  Fri: 6,
  Sat: 8,
  Sun: 2
}
```

---

## 🚀 Approach

1. **Map Dates to Weekdays**

   * Parse each date and determine its weekday (`Mon`, `Tue`, etc.).
   * Sum values for each weekday.

2. **Handle Missing Days**

   * Identify missing weekdays in the output.
   * Replace them with the **mean of the nearest available previous and next day**.

3. **Return Final Dictionary**

   * Ensure all 7 days are present in the final output.

---

## 💡 Complexity

* **Time Complexity:** O(n) — single pass through input + constant time pass for 7 days.
* **Space Complexity:** O(1) — fixed-size output dictionary.

---

## 📂 File Structure

```
weekday-sum-solution/
│
├── main.js         # Main solution code
├── unit_test.js    # Unit tests
└── README.md       # Problem description, approach, and usage
```

---

## 🧪 Running the Code

### **Run the solution**

```bash
node main.js
```

### **Run the tests**

```bash
node unit_test.js
```

---

## 📜 Constraints

* At least `Monday` and `Sunday` exist in the input.
* Date range: `1970-01-01` to `2100-01-01`.
* Values are integers between `-1,000,000` and `1,000,000`.

---

## 🏆 Features

* Handles **complete** and **incomplete** week data.
* Works with **negative values**.
* Includes **performance test** for large inputs.
* Fully **modular** and **easy to test**.


