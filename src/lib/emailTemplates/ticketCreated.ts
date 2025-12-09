/**
 * Email template for ticket creation
 */
export const ticketCreatedTemplate = (
    clientName: string,
    ticketTitle: string,
    ticketDescription: string,
    ticketId: string,
    priority: string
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
            max-width: 600px;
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
          .ticket-info {
            background: white;
            padding: 20px;
            border-radius: 8px;
            margin: 20px 0;
            border-left: 4px solid #6366f1;
          }
          .priority-badge {
            display: inline-block;
            padding: 4px 12px;
            border-radius: 20px;
            font-size: 12px;
            font-weight: 600;
            color: white;
            background: ${priorityColors[priority] || "#6b7280"};
            margin-top: 10px;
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
          <h1>Ticket Created Successfully</h1>
        </div>
        <div class="content">
          <h2>Hello ${clientName},</h2>
          <p>Your support ticket has been created successfully. Our team will review it and respond as soon as possible.</p>
          
          <div class="ticket-info">
            <h3 style="margin-top: 0; color: #111827;">${ticketTitle}</h3>
            <p style="color: #4b5563; white-space: pre-wrap;">${ticketDescription}</p>
            <span class="priority-badge">${priorityText[priority] || priority.toUpperCase()} Priority</span>
          </div>

          <p>You can track the status of your ticket at any time through your client panel.</p>
          <a href="${appUrl}/client-panel" class="button">View My Tickets</a>
          
          <p style="margin-top: 30px;">If you have any questions, please don't hesitate to contact us.</p>
          <p>Thank you for using HelpDeskPro!</p>
        </div>
        <div class="footer">
          <p>© ${new Date().getFullYear()} HelpDeskPro. All rights reserved.</p>
        </div>
      </body>
    </html>
  `;
};

