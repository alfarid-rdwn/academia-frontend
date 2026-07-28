export function formatDueDate(date) {

    const today = new Date();

    const due = new Date(date);

    today.setHours(0,0,0,0);

    due.setHours(0,0,0,0);

    const diff = Math.ceil(

        (due - today) /

        (1000 * 60 * 60 * 24)

    );

    if (diff === 0) return "Today";

    if (diff === 1) return "Tomorrow";

    if (diff <= 7) return `${diff} Days Left`;

    return due.toLocaleDateString("en-US",{

        month:"short",

        day:"numeric",

        year:"numeric"

    });

}