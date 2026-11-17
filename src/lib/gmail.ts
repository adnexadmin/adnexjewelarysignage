/**
 * Gmail API Helper for sending emails, drafts, and fetching user messages
 */

export interface GmailUserProfile {
  emailAddress: string;
  messagesTotal: number;
  threadsTotal: number;
  historyId: string;
}

export interface GmailMessageSummary {
  id: string;
  threadId: string;
  snippet?: string;
  date?: string;
  subject?: string;
  to?: string;
  from?: string;
}

/**
 * Base64URL encode string or byte array for Gmail API payload
 */
function base64UrlEncode(str: string): string {
  // Convert string to UTF-8 encoded bytes first to support non-ASCII (Arabic, emojis)
  const bytes = new TextEncoder().encode(str);
  let binary = '';
  for (let i = 0; i < bytes.byteLength; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary)
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '');
}

/**
 * Get current user profile details from Gmail API
 */
export async function getGmailUserProfile(accessToken: string): Promise<GmailUserProfile> {
  const response = await fetch('https://gmail.googleapis.com/gmail/v1/users/me/profile', {
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
    },
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Gmail API error (${response.status}): ${errorText}`);
  }

  return await response.json();
}

/**
 * Send an email via Gmail API
 */
export async function sendGmailEmail({
  accessToken,
  to,
  subject,
  htmlBody,
  senderName,
}: {
  accessToken: string;
  to: string;
  subject: string;
  htmlBody: string;
  senderName?: string;
}): Promise<{ id: string; threadId: string }> {
  const fromHeader = senderName ? `From: ${senderName}\r\n` : '';
  
  const rawEmail = [
    fromHeader,
    `To: ${to}\r\n`,
    `Subject: =?utf-8?B?${btoa(unescape(encodeURIComponent(subject)))}?=\r\n`,
    'MIME-Version: 1.0\r\n',
    'Content-Type: text/html; charset=utf-8\r\n\r\n',
    htmlBody,
  ].join('');

  const encodedMessage = base64UrlEncode(rawEmail);

  const response = await fetch('https://gmail.googleapis.com/gmail/v1/users/me/messages/send', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      raw: encodedMessage,
    }),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    const message = errorData.error?.message || `Failed to send email (${response.status})`;
    throw new Error(message);
  }

  return await response.json();
}

/**
 * List recent messages sent or received by the user
 */
export async function listRecentGmailMessages(
  accessToken: string,
  maxResults = 10,
  query = ''
): Promise<GmailMessageSummary[]> {
  const url = new URL('https://gmail.googleapis.com/gmail/v1/users/me/messages');
  url.searchParams.set('maxResults', maxResults.toString());
  if (query) {
    url.searchParams.set('q', query);
  }

  const response = await fetch(url.toString(), {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Failed to list messages: ${errorText}`);
  }

  const data = await response.json();
  if (!data.messages || data.messages.length === 0) {
    return [];
  }

  // Fetch detail snippets for messages in parallel
  const detailPromises = data.messages.slice(0, maxResults).map(async (msg: { id: string; threadId: string }) => {
    try {
      const detailRes = await fetch(
        `https://gmail.googleapis.com/gmail/v1/users/me/messages/${msg.id}?format=metadata&metadataHeaders=Subject&metadataHeaders=To&metadataHeaders=From&metadataHeaders=Date`,
        {
          headers: { Authorization: `Bearer ${accessToken}` },
        }
      );
      if (!detailRes.ok) return { id: msg.id, threadId: msg.threadId };
      const detail = await detailRes.json();
      
      const headers = detail.payload?.headers || [];
      const getHeader = (name: string) => headers.find((h: any) => h.name.toLowerCase() === name.toLowerCase())?.value;

      return {
        id: msg.id,
        threadId: msg.threadId,
        snippet: detail.snippet,
        subject: getHeader('Subject') || '(No Subject)',
        to: getHeader('To') || '',
        from: getHeader('From') || '',
        date: getHeader('Date') || '',
      };
    } catch {
      return { id: msg.id, threadId: msg.threadId };
    }
  });

  return await Promise.all(detailPromises);
}
