export function getProgress(startTime) {

    const now = new Date();

    const [hour, minute] = startTime.split(":").map(Number);

    const start = new Date();

    start.setHours(hour);
    start.setMinutes(minute);
    start.setSeconds(0);

    const total = 24 * 60;

    const remaining = (start - now) / 60000;

    const progress = ((total - remaining) / total) * 100;

    return Math.max(0, Math.min(progress, 100));

}