/* ============================================================
   SITE_CONFIG - Brownsville Demolition (FORM-ONLY A/B track)
   Edit ONLY this file to connect the lead form.
   ============================================================ */
window.SITE_CONFIG = {
  siteName: "Brownsville Demolition",
  track: "form-only",

  /* Phone is intentionally disabled on the form-only track.
     Do not enable it here; that would break the A/B comparison. */
  phone: { enabled: false },

  /* LEAD FORM ENDPOINT
     Default: Web3Forms (free). Create an access key at https://web3forms.com
     and paste it below, replacing the placeholder.
     Formspree alternative: set provider to "formspree" and endpoint to
     "https://formspree.io/f/YOUR_FORM_ID" (no access key needed). */
  form: {
    provider: "web3forms",
    endpoint: "https://api.web3forms.com/submit",
    accessKey: "d1bafb80-c809-4127-8d39-861c46ecadc4",
    subject: "New quote request - brownsvilledemolition.com"
  }
};
