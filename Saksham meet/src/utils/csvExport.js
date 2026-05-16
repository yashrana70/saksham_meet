export const exportParticipantsToCSV = (participantsData) => {
  if (!participantsData || participantsData.length === 0) {
    alert("No participant data to export.");
    return;
  }

  // Create CSV Header
  const headers = ["Participant Name", "Join Time", "Leave Time", "Total Duration (Mins)"];
  
  // Format rows
  const rows = participantsData.map(p => {
    const joinTime = new Date(p.joinedAt).toLocaleString();
    const leaveTime = p.leftAt ? new Date(p.leftAt).toLocaleString() : "Still in meeting";
    
    // Calculate duration in minutes if they left, or until now if still present
    const endTime = p.leftAt ? p.leftAt : Date.now();
    const durationMs = endTime - p.joinedAt;
    const durationMins = (durationMs / 60000).toFixed(2);
    
    // Escape quotes in names
    const safeName = p.name ? p.name.replace(/"/g, '""') : 'Unknown User';

    return `"${safeName}","${joinTime}","${leaveTime}","${durationMins}"`;
  });

  const csvContent = [headers.join(","), ...rows].join("\n");

  // Create a Blob and trigger download
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  
  const link = document.createElement("a");
  link.setAttribute("href", url);
  
  const dateStr = new Date().toISOString().split('T')[0];
  link.setAttribute("download", `SakshamMeet_Participants_${dateStr}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};
