
//Format seconds into "Xm Ysec".

export function formatDuration(seconds: number): string {
  if (seconds === 0) return "0";
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  if (m === 0) return `${s}sec`;
  if (s === 0) return `${m}m`;
  return `${m}m ${s}sec`;
}


//Format an ISO date string to relative "X days ago".

export function formatLastSession(dates: string[]): string {
  if (!dates || dates.length === 0) return "-";
  const diff = Date.now() - new Date(dates[0]).getTime();
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  if (days === 0) return "Today";
  if (days === 1) return "Yesterday";
  return `${days} days ago`;
}

function ordinal(n: number): string {
  const s = ["th", "st", "nd", "rd"];
  const v = n % 100;
  return n + (s[(v - 20) % 10] || s[v] || s[0]);
}

//Format ISO date to "April 29th".

export function formatDateHeader(iso: string): string {
  const d = new Date(iso);
  const month = d.toLocaleString("en-US", { month: "long" });
  return `${month} ${ordinal(d.getDate())}`;
}


//Format ISO date to "11:00 am".

export function formatTime(iso: string): string {
  const d = new Date(iso);
  return d
    .toLocaleString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    })
    .toLowerCase();
}

//Format ISO date to "10th May 2026".
export function formatFeedbackDate(iso: string): string {
  const d = new Date(iso);
  const month = d.toLocaleString("en-US", { month: "long" });
  return `${ordinal(d.getDate())} ${month} ${d.getFullYear()}`;
}


export function formatFeedbackTime(iso: string): string {
  return formatTime(iso);
}
