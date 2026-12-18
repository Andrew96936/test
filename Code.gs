/**
 * Voice Link - two-way Vietnamese / Traditional Chinese translation API
 *
 * Deploy this Apps Script project as a Web App:
 *   Execute as: Me
 *   Who has access: Anyone
 * Then paste the deployment URL ending in /exec into GAS_URL in index.html.
 */
function doGet(e) {
  const params = (e && e.parameter) ? e.parameter : {};
  const text = String(params.text || '').trim();
  const source = normalizeLanguage_(params.source || 'vi');
  const target = normalizeLanguage_(params.target || 'zh-TW');

  if (!text) {
    return json_({ error: 'Missing text parameter.' });
  }
  if (text.length > 5000) {
    return json_({ error: 'Text exceeds the 5000-character limit.' });
  }

  // Only allow the two translation directions supported by this website.
  const allowedPair =
    (source === 'vi' && target === 'zh-TW') ||
    (source === 'zh-TW' && target === 'vi');

  if (!allowedPair) {
    return json_({ error: 'Unsupported language pair. Use vi ↔ zh-TW.' });
  }

  try {
    // LanguageApp.translate(text, sourceLanguage, targetLanguage)
    // returns a translated string from Google Apps Script Language service.
    const translated = LanguageApp.translate(text, source, target);
    return json_({
      translation: translated,
      source: source,
      target: target
    });
  } catch (error) {
    return json_({ error: String(error && error.message ? error.message : error) });
  }
}

function normalizeLanguage_(language) {
  const value = String(language || '').trim();
  if (value === 'zh' || value === 'zh-Hant' || value === 'zh-TW') return 'zh-TW';
  if (value === 'vi') return 'vi';
  return value;
}

function json_(data) {
  return ContentService
    .createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}
