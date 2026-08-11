// netlify/functions/connect-instagram.js
//
// Visiting /.netlify/functions/connect-instagram (or the redirect below)
// asks PostPeer for a brand-new Instagram OAuth link and immediately
// redirects the visitor to it. Every visit gets its own fresh link,
// so the same URL can be shared with unlimited clients.

exports.handler = async (event) => {
  const apiKey = process.env.POSTPEER_API_KEY;

  const failRedirect = {
    statusCode: 302,
    headers: { Location: "/?error=1" },
    body: "",
  };

  if (!apiKey) {
    console.error("POSTPEER_API_KEY is not set.");
    return failRedirect;
  }

  try {
    const response = await fetch("https://api.postpeer.dev/v1/connect/instagram", {
      method: "GET",
      headers: {
        "x-access-key": apiKey,
      },
    });

    if (!response.ok) {
      const errText = await response.text();
      console.error("PostPeer error:", response.status, errText);
      return failRedirect;
    }

    const data = await response.json();

    if (!data.url) {
      console.error("PostPeer response missing url:", data);
      return failRedirect;
    }

    return {
      statusCode: 302,
      headers: {
        Location: data.url,
      },
      body: "",
    };
  } catch (err) {
    console.error("Unexpected error:", err);
    return failRedirect;
  }
};
