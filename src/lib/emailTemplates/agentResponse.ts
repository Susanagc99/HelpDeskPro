/**
 * Email template for agent response/comment
 */
export const agentResponseTemplate = (
  clientName: string,
  ticketTitle: string,
  agentName: string,
  commentMessage: string,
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
          .comment-box {
            background: rgba(99, 102, 241, 0.05);
            padding: 20px;
            border-radius: 8px;
            margin: 20px 0;
            border-left: 3px solid #6366f1;
          }
          .agent-name {
            color: #6366f1;
            font-weight: 600;
            margin-bottom: 10px;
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
          <h1>New Response to Your Ticket</h1>
        </div>
        <div class="content">
          <h2>Hello ${clientName},</h2>
          <p>An agent has responded to your support ticket. Here's what they said:</p>
          
          <div class="ticket-info">
            <h3 style="margin-top: 0; color: #111827;">${ticketTitle}</h3>
          </div>

          <div class="comment-box">
            <div class="agent-name">Response from ${agentName}:</div>
            <p style="color: #374151; white-space: pre-wrap; margin: 0;">${commentMessage}</p>
          </div>

          <p>You can view the full conversation and respond through your client panel.</p>
          <a href="${appUrl}/client-panel" class="button">View Ticket Details</a>
          
          <p style="margin-top: 30px;">If you have any additional questions, please feel free to add a comment to your ticket.</p>
          <p>Thank you for using HelpDeskPro!</p>
        </div>
        <div class="footer">
          <p>© ${new Date().getFullYear()} HelpDeskPro. All rights reserved.</p>
        </div>
      </body>
    </html>
  `;
};
