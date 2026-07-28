// ======================================
// Class Status Utility
// ======================================

export function getClassStatus(startTime, endTime) {

    const now = new Date();

    const today = now.toISOString().split("T")[0];

    const start = new Date(`${today}T${startTime}`);

    const end = new Date(`${today}T${endTime}`);

    // ==========================
    // Upcoming
    // ==========================

    if (now < start) {

        const minutes = Math.floor((start - now) / 60000);

        if (minutes <= 15) {

            return {
                label: "Starting Soon",
                color: "yellow",
                remaining: formatRemaining(minutes),
                progress: getProgress(startTime, endTime),
            };

        }

        return {

            label: "Upcoming",

            color: "indigo",

            remaining: formatRemaining(minutes),

            progress: getProgress(startTime, endTime),

        };

    }

    // ==========================
    // In Progress
    // ==========================

    if (now >= start && now <= end) {

        return {

            label: "In Progress",

            color: "green",

            remaining: "Class in session",

            progress: getProgress(startTime, endTime),

        };

    }

    // ==========================
    // Completed
    // ==========================

    return {

        label: "Completed",

        color: "red",

        remaining: "Finished",

        progress: 100,

    };

}

// ======================================
// Remaining Time
// ======================================

export function getRemainingTime(startTime) {

    const now = new Date();

    const today = now.toISOString().split("T")[0];

    const start = new Date(`${today}T${startTime}`);

    const diff = start - now;

    if (diff <= 0) {

        return "Started";

    }

    const minutes = Math.floor(diff / 60000);

    return formatRemaining(minutes);

}

// ======================================
// Progress
// ======================================

export function getProgress(startTime, endTime) {

    const now = new Date();

    const today = now.toISOString().split("T")[0];

    const start = new Date(`${today}T${startTime}`);

    const end = new Date(`${today}T${endTime}`);

    // Before class

    if (now < start) {

        const countdown = 120;

        const remaining = (start - now) / 60000;

        const value =
            ((countdown - remaining) / countdown) * 100;

        return Math.max(
            5,
            Math.min(100, value)
        );

    }

    // Finished

    if (now >= end) {

        return 100;

    }

    // During class

    const total = end - start;

    const passed = now - start;

    const value = (passed / total) * 100;

    return Math.max(
        0,
        Math.min(100, value)
    );

}

// ======================================
// Helper
// ======================================

function formatRemaining(minutes) {

    if (minutes <= 0) {

        return "Started";

    }

    const hour = Math.floor(minutes / 60);

    const minute = minutes % 60;

    if (hour > 0) {

        return `${hour}h ${minute}m`;

    }

    return `${minute} min`;

}