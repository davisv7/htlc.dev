const CALLBACK = "https://livingroomofsatoshi.com/api/v1/lnurl/payreq/1c35d9f5-767a-4dc2-a66d-06db259a7116";
const NOSTR_PUBKEY = "be1d89794bf92de5dd64c1e60f6a2c70c140abac9932418fee30c5c637fe9479";
const DOMAIN = "htlc.dev";

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const m = url.pathname.match(/^\/\.well-known\/lnurlp\/([^/]+)\/?$/);
    if (!m) return env.ASSETS.fetch(request);

    const name = decodeURIComponent(m[1]).slice(0, 64).replace(/[^\w.-]/g, "");
    const address = `${name}@${DOMAIN}`;
    const metadata = JSON.stringify([
      ["text/plain", `Pay ${address}`],
      ["text/identifier", address],
    ]);

    return Response.json(
      {
        callback: CALLBACK,
        maxSendable: 100000000000,
        minSendable: 1000,
        metadata,
        commentAllowed: 255,
        tag: "payRequest",
        allowsNostr: true,
        nostrPubkey: NOSTR_PUBKEY,
      },
      { headers: { "access-control-allow-origin": "*" } },
    );
  },
};
