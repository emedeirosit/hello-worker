export default {
  async fetch(request: Request): Promise<Response> {
    const url = new URL(request.url);

    return new Response(
      `
      <html>
        <body>
          <h1>Hello from Cloudflare Workers</h1>
          <p>This Worker is running.</p>
          <p>Path: ${url.pathname}</p>
        </body>
      </html>
      `,
      {
        headers: {
          "content-type": "text/html; charset=UTF-8",
        },
      }
    );
  },
};