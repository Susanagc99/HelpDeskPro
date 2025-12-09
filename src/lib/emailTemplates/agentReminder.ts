/**
 * Email template for agent reminders about unresponded tickets
 */
export const agentReminderTemplate = (
    agentName: string,
    tickets: Array<{
        title: string;
        priority: string;
        createdAt: Date;
        clientName: string;
    }>
): string => {
    const appUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
    const priorityColors: Record<string, string> = {
        low: "#10b981",
        medium: "#f59e0b",
        high: "#ef4444",
    };
    const priorityText: Record<string, string> = {
        low: "Low",
        medium: "Medium",
        high: "High",
    };

    const ticketsList = tickets
        .map(
            (ticket, index) => `
        <tr style="border-bottom: 1px solid #e5e7eb;">
            <td style="padding: 12px; color: #111827; font-weight: 600;">${index + 1}</td>
            <td style="padding: 12px; color: #111827;">${ticket.title}</td>
            <td style="padding: 12px; color: #4b5563;">${ticket.clientName}</td>
            <td style="padding: 12px;">
                <span style="display: inline-block; padding: 4px 12px; border-radius: 20px; font-size: 12px; font-weight: 600; color: white; background: ${priorityColors[ticket.priority] || "#6b7280"};">
                    ${priorityText[ticket.priority] || ticket.priority.toUpperCase()}
                </span>
            </td>
            <td style="padding: 12px; color: #6b7280; font-size: 14px;">
                ${new Date(ticket.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
            </td>
        </tr>
    `
        )
        .join("");

    return `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8">
        <style>
          body {
            font-family: Arial, sans-serif;
            line-height: 1.6;
            color: #333;
            max-width: 700px;
            margin: 0 auto;
            padding: 20px;
          }
          .header {
            background: linear-gradient(135deg, #6366f1 0%, #a855f7 100%);
            color: white;
            padding: 30px;
            text-align: center;
            border-radius: 10px 10px 0 0;
          }
          .content {
            background: #f9fafb;
            padding: 30px;
            border-radius: 0 0 10px 10px;
          }
          .alert-box {
            background: #fef3c7;
            border-left: 4px solid #f59e0b;
            padding: 20px;
            border-radius: 8px;
            margin: 20px 0;
          }
          .tickets-table {
            width: 100%;
            background: white;
            border-radius: 8px;
            overflow: hidden;
            margin: 20px 0;
            box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
          }
          .tickets-table table {
            width: 100%;
            border-collapse: collapse;
          }
          .tickets-table th {
            background: #6366f1;
            color: white;
            padding: 12px;
            text-align: left;
            font-weight: 600;
            font-size: 14px;
          }
          .tickets-table td {
            padding: 12px;
          }
          .button {
            display: inline-block;
            background: linear-gradient(135deg, #6366f1 0%, #a855f7 100%);
            color: white !important;
            padding: 12px 30px;
            text-decoration: none !important;
            border-radius: 5px;
            margin-top: 20px;
          }
          .button:link,
          .button:visited,
          .button:hover,
          .button:active {
            color: white !important;
            text-decoration: none !important;
          }
          .footer {
            text-align: center;
            margin-top: 30px;
            color: #6b7280;
            font-size: 12px;
          }
        </style>
      </head>
      <body>
        <div class="header">
          <h1>Ticket Reminder</h1>
        </div>
        <div class="content">
          <h2>Hello ${agentName},</h2>
          <p>You have <strong>${tickets.length}</strong> ticket(s) waiting for agent response.</p>
          
          <div class="alert-box">
            <strong>⚠️ Action Required:</strong> These tickets are open and haven't received a response from an agent yet. Please review and respond as soon as possible.
          </div>

          <div class="tickets-table">
            <table>
              <thead>
                <tr>
                  <th>#</th>
                  <th>Title</th>
                  <th>Client</th>
                  <th>Priority</th>
                  <th>Created</th>
                </tr>
              </thead>
              <tbody>
                ${ticketsList}
              </tbody>
            </table>
          </div>

          <p>Please review these tickets and provide responses to ensure our clients receive timely support.</p>
          <a href="${appUrl}/agent-panel" class="button">View All Tickets</a>
          
          <p style="margin-top: 30px;">Thank you for your attention to these matters.</p>
        </div>
        <div class="footer">
          <p>© ${new Date().getFullYear()} HelpDeskPro. All rights reserved.</p>
        </div>
      </body>
    </html>
  `;
};

