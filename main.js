// Class name as requested
class Main {
    /**
     * Function to solve the problem as described
     * @param {Object} D - Input dictionary { 'YYYY-MM-DD': int }
     * @returns {Object} - Output dictionary { 'Mon': sum, ... }
     */
    static solution(D) {
        // Mapping day index (0=Sun) to weekday string
        const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

        // Initialize output dictionary with all days = 0
        let output = { Mon: 0, Tue: 0, Wed: 0, Thu: 0, Fri: 0, Sat: 0, Sun: 0 };
        let presentDays = new Set(); // Track days that actually exist in input

        // Step 1: Sum values for each weekday
        for (let dateStr in D) {
            let date = new Date(dateStr);
            let dayName = dayNames[date.getDay()]; // Convert to weekday
            output[dayName] += D[dateStr];
            presentDays.add(dayName);
        }

        // Step 2: Fill missing days using mean of prev & next
        const daysOrder = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
        for (let i = 0; i < daysOrder.length; i++) {
            let day = daysOrder[i];
            if (!presentDays.has(day)) {
                // Find previous day's value
                let prevIndex = (i - 1 + 7) % 7;
                while (!presentDays.has(daysOrder[prevIndex])) {
                    prevIndex = (prevIndex - 1 + 7) % 7;
                }
                let prevValue = output[daysOrder[prevIndex]];

                // Find next day's value
                let nextIndex = (i + 1) % 7;
                while (!presentDays.has(daysOrder[nextIndex])) {
                    nextIndex = (nextIndex + 1) % 7;
                }
                let nextValue = output[daysOrder[nextIndex]];

                // Assign mean
                output[day] = Math.floor((prevValue + nextValue) / 2);
            }
        }

        return output;
    }
}
