async function parseJsonSafe(res) {
  const text = await res.text();
  try {
    return text ? JSON.parse(text) : {};
  } catch {
    return { error: text || 'Invalid server response' };
  }
}

export async function fetchPublicContent() {
  const res = await fetch('/api/content');
  const data = await parseJsonSafe(res);
  if (!res.ok) {
    throw new Error(data.error || 'Failed to load catering content.');
  }
  return data;
}

export async function submitEnquiry(payload) {
  const res = await fetch('/api/enquiries', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const data = await parseJsonSafe(res);
  if (!res.ok) {
    const err = new Error(data.error || 'Failed to submit enquiry.');
    err.status = res.status;
    err.code = data.code;
    err.fields = data.fields;
    err.enquiryCode = data.enquiryCode;
    throw err;
  }
  return data;
}

export async function adminRequest(path, accessToken, options = {}) {
  const res = await fetch(path, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${accessToken}`,
      ...(options.headers || {}),
    },
  });
  const data = await parseJsonSafe(res);
  if (!res.ok) {
    const err = new Error(data.error || 'Admin request failed.');
    err.status = res.status;
    err.code = data.code;
    throw err;
  }
  return data;
}
