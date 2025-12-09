/**
 * Email template for ticket closure
 */
export const ticketClosedTemplate = (
    clientName: string,
    ticketTitle: string,
    ticketId: string
): string => {
    const appUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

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
            background: linear-gradient(135deg, #10b981 0%, #059669 100%);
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
            border-left: 4px solid #10b981;
          }
          .status-badge {
            display: inline-block;
            padding: 6px 16px;
            border-radius: 20px;
            font-size: 14px;
            font-weight: 600;
            color: white;
            background: #10b981;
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
          <h1>Ticket Closed</h1>
        </div>
        <div class="content">
          <h2>Hello ${clientName},</h2>
          <p>Your support ticket has been closed. We hope we were able to resolve your issue successfully.</p>
          
          <div class="ticket-info">
            <h3 style="margin-top: 0; color: #111827;">${ticketTitle}</h3>
            <span class="status-badge">CLOSED</span>
          </div>

          <p>You can view all your tickets and their history in your client panel.</p>
          <a href="${appUrl}/client-panel" class="button">View My Tickets</a>
          
          <p style="margin-top: 30px;">If you need further assistance, please don't hesitate to create a new ticket.</p>
          <p>Thank you for using HelpDeskPro!</p>
        </div>
        <div class="footer">
          <p>© ${new Date().getFullYear()} HelpDeskPro. All rights reserved.</p>
        </div>
      </body>
    </html>
  `;
};

