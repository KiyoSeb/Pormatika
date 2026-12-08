// Sends an email through EmailJS. Keys live in email-config.js.
// Returns { ok: true } or { ok: false, error }.
async function sendEmail(templateId, params){
  const c = window.EMAIL_CONFIG || {};
  if (!window.emailjs || !c.publicKey || !templateId) return { ok: false, error: "Email service is not available right now." };
  try {
    emailjs.init({ publicKey: c.publicKey });
    await emailjs.send(c.serviceId, templateId, params);
    return { ok: true };
  } catch (err) {
    return { ok: false, error: (err && (err.text || err.message)) || "unknown error" };
  }
}
