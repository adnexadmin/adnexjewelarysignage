export interface GooglePresentationFile {
  id: string;
  name: string;
  thumbnailLink?: string;
  webViewLink?: string;
  iconLink?: string;
  modifiedTime?: string;
}

export interface GoogleSlidePage {
  objectId: string;
  pageElements?: any[];
}

export interface GooglePresentationDetails {
  presentationId: string;
  title: string;
  slides?: GoogleSlidePage[];
  pageSize?: {
    width?: { magnitude: number; unit: string };
    height?: { magnitude: number; unit: string };
  };
}

/**
 * Extracts a Google Slides presentation ID from a full Google Slides URL or returns the ID if already clean.
 */
export function parsePresentationId(input: string): string {
  if (!input) return '';
  const trimmed = input.trim();
  const match = trimmed.match(/\/presentation\/d\/([a-zA-Z0-9-_]+)/);
  if (match && match[1]) {
    return match[1];
  }
  // Check if it looks like a standalone ID
  if (/^[a-zA-Z0-9-_]{20,}$/.test(trimmed)) {
    return trimmed;
  }
  return trimmed;
}

/**
 * Lists user's Google Slides presentations from Google Drive.
 */
export async function listGoogleSlidesPresentations(accessToken: string): Promise<GooglePresentationFile[]> {
  const query = encodeURIComponent("mimeType='application/vnd.google-apps.presentation' and trashed=false");
  const fields = encodeURIComponent("files(id, name, thumbnailLink, webViewLink, iconLink, modifiedTime)");
  const url = `https://www.googleapis.com/drive/v3/files?q=${query}&fields=${fields}&orderBy=modifiedTime%20desc&pageSize=20`;

  const response = await fetch(url, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.error?.message || `Failed to fetch presentations (${response.status})`);
  }

  const data = await response.json();
  return data.files || [];
}

/**
 * Fetches presentation structure and slide details from Google Slides API.
 */
export async function getGooglePresentation(
  presentationId: string,
  accessToken: string
): Promise<GooglePresentationDetails> {
  const cleanId = parsePresentationId(presentationId);
  const url = `https://slides.googleapis.com/v1/presentations/${cleanId}`;

  const response = await fetch(url, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.error?.message || `Failed to get presentation (${response.status})`);
  }

  return await response.json();
}

/**
 * Generates an embedded Google Slides player URL.
 */
export function getGoogleSlidesEmbedUrl(presentationId: string, delayMs: number = 5000): string {
  const cleanId = parsePresentationId(presentationId);
  if (!cleanId) return '';
  return `https://docs.google.com/presentation/d/${cleanId}/embed?start=true&loop=true&delayms=${delayMs}`;
}

/**
 * Generates an editable Google Slides presentation link.
 */
export function getGoogleSlidesEditUrl(presentationId: string): string {
  const cleanId = parsePresentationId(presentationId);
  if (!cleanId) return '';
  return `https://docs.google.com/presentation/d/${cleanId}/edit`;
}

export interface GoldRateItem {
  purity: string;
  price: string;
  unit: string;
}

/**
 * Creates a brand new Google Slides presentation with live gold rates & showroom banners.
 */
export async function createGoldRatesPresentation(
  title: string,
  currency: string,
  country: string,
  rates: GoldRateItem[],
  accessToken: string
): Promise<{ presentationId: string; webViewLink: string }> {
  // 1. Create a blank presentation
  const createRes = await fetch('https://slides.googleapis.com/v1/presentations', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      title: title || `Adnex Gold Rates Signage - ${country}`,
    }),
  });

  if (!createRes.ok) {
    const err = await createRes.json().catch(() => ({}));
    throw new Error(err.error?.message || 'Failed to create Google Slides presentation');
  }

  const createdData = await createRes.json();
  const presentationId = createdData.presentationId;
  const firstSlideId = createdData.slides?.[0]?.objectId || 'slide_1';

  // 2. Perform batch updates to populate the slides with gold signage details
  const requests: any[] = [];

  // Slide 1: Main Title Banner
  requests.push({
    createShape: {
      objectId: 'title_box_1',
      shapeType: 'RECTANGLE',
      elementProperties: {
        pageObjectId: firstSlideId,
        size: { width: { magnitude: 6000000, unit: 'EMU' }, height: { magnitude: 1500000, unit: 'EMU' } },
        transform: { scaleX: 1, scaleY: 1, translateX: 500000, translateY: 500000, unit: 'EMU' },
      },
    },
  });

  requests.push({
    insertText: {
      objectId: 'title_box_1',
      text: `${title}\nLive Gold Rates • ${country}\nUpdated: ${new Date().toLocaleDateString()} ${new Date().toLocaleTimeString()}`,
    },
  });

  // Style title text
  requests.push({
    updateTextStyle: {
      objectId: 'title_box_1',
      style: {
        bold: true,
        fontSize: { magnitude: 24, unit: 'PT' },
        foregroundColor: { opaqueColor: { rgbColor: { red: 0.82, green: 0.65, blue: 0.15 } } },
        fontFamily: 'Montserrat',
      },
      textRange: { type: 'ALL' },
    },
  });

  // Slide 1: Gold Rates Table/Text
  let yOffset = 2200000;
  rates.forEach((rate, index) => {
    const boxId = `rate_box_${index}`;
    requests.push({
      createShape: {
        objectId: boxId,
        shapeType: 'ROUNDED_RECTANGLE',
        elementProperties: {
          pageObjectId: firstSlideId,
          size: { width: { magnitude: 5800000, unit: 'EMU' }, height: { magnitude: 800000, unit: 'EMU' } },
          transform: { scaleX: 1, scaleY: 1, translateX: 600000, translateY: yOffset, unit: 'EMU' },
        },
      },
    });

    requests.push({
      insertText: {
        objectId: boxId,
        text: `  ${rate.purity} Gold Rate:   ${rate.price} ${currency} / ${rate.unit}`,
      },
    });

    requests.push({
      updateTextStyle: {
        objectId: boxId,
        style: {
          bold: true,
          fontSize: { magnitude: 20, unit: 'PT' },
          foregroundColor: { opaqueColor: { rgbColor: { red: 0.1, green: 0.1, blue: 0.1 } } },
          fontFamily: 'Roboto',
        },
        textRange: { type: 'ALL' },
      },
    });

    yOffset += 950000;
  });

  // 3. Send batchUpdate to Google Slides
  const batchRes = await fetch(`https://slides.googleapis.com/v1/presentations/${presentationId}:batchUpdate`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ requests }),
  });

  if (!batchRes.ok) {
    console.warn('Batch update to Google Slides encountered non-fatal error:', await batchRes.json().catch(() => ({})));
  }

  const webViewLink = getGoogleSlidesEditUrl(presentationId);
  return { presentationId, webViewLink };
}
