export function normalizeWebsiteUrl(raw = '') {
  return raw.trim().replace(/\/+$/, '').toLowerCase();
}

export function isDuplicateWebsiteUrl(websites, candidateUrl, excludeId = null) {
  const normalized = normalizeWebsiteUrl(candidateUrl);
  if (!normalized) return false;
  return websites.some(
    (site) => site.id !== excludeId && normalizeWebsiteUrl(site.url) === normalized
  );
}

export function validateWebsitePayload(form, existingWebsites = [], excludeId = null) {
  const errors = {};
  if (!form.name?.trim()) errors.name = 'Website name is required.';
  if (!form.projectId) errors.projectId = 'Please select a project.';
  if (!form.url?.trim()) {
    errors.url = 'Website URL is required.';
  } else {
    try {
      const parsed = new URL(form.url.trim());
      if (!['http:', 'https:'].includes(parsed.protocol)) {
        errors.url = 'URL must start with http:// or https://';
      } else if (isDuplicateWebsiteUrl(existingWebsites, form.url, excludeId)) {
        errors.url = 'This website URL is already registered in your workspace.';
      }
    } catch {
      errors.url = 'Please enter a valid URL (e.g. https://example.com/).';
    }
  }
  return errors;
}
