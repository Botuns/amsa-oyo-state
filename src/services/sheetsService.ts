import type { FormSubmission } from '../types';

const GOOGLE_SHEETS_URL = import.meta.env.VITE_GOOGLE_SHEETS_WEB_APP_URL;

export async function submitToGoogleSheets(data: FormSubmission): Promise<{ success: boolean; message: string }> {
  if (!GOOGLE_SHEETS_URL) {
    console.error('Google Sheets URL not configured');
    return { success: false, message: 'Form submission is not configured. Please contact the administrator.' };
  }

  try {
    const response = await fetch(GOOGLE_SHEETS_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'text/plain;charset=utf-8', 
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const result = await response.json();
    return result;
  } catch (error) {
    console.error('Error submitting form:', error);
    return { success: false, message: 'Failed to submit form. Please try again.' };
  }
}
