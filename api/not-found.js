/**
 * Serverless HTTP 404 handler for disabled routes (e.g., /easy-step-by-step-setup-guide).
 * Returns a genuine HTTP 404 Not Found status without redirecting.
 */
const NOT_FOUND_HTML = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="robots" content="noindex, nofollow" />
    <title>404 Page Not Found | Nova Ink LLC</title>
    <link rel="icon" type="image/png" href="/favicon.png" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;600;700;800&display=swap" rel="stylesheet" />
    <style>
      * { box-sizing: border-box; margin: 0; padding: 0; }
      body {
        font-family: 'Manrope', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
        background-color: #F8FAFC;
        color: #1E293B;
        min-height: 100vh;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 24px;
        -webkit-font-smoothing: antialiased;
      }
      .card {
        max-width: 480px;
        width: 100%;
        background: #FFFFFF;
        border: 1px solid #E2E8F0;
        border-radius: 20px;
        padding: 40px 32px;
        text-align: center;
        box-shadow: 0 4px 20px rgba(15, 23, 42, 0.05);
      }
      .code {
        display: inline-block;
        font-size: 13px;
        font-weight: 800;
        letter-spacing: 0.08em;
        text-transform: uppercase;
        color: #0096D6;
        background: #EFF6FC;
        border: 1px solid #DBEAFE;
        padding: 6px 14px;
        border-radius: 9999px;
        margin-bottom: 16px;
      }
      h1 {
        font-size: 28px;
        font-weight: 800;
        color: #0F172A;
        margin-bottom: 12px;
        letter-spacing: -0.02em;
      }
      p {
        font-size: 15px;
        line-height: 1.6;
        color: #475569;
        margin-bottom: 28px;
      }
      a {
        display: inline-block;
        background-color: #0096D6;
        color: #FFFFFF;
        font-size: 13px;
        font-weight: 800;
        text-transform: uppercase;
        letter-spacing: 0.06em;
        text-decoration: none;
        padding: 13px 28px;
        border-radius: 12px;
        transition: background-color 0.2s ease;
      }
      a:hover {
        background-color: #0077B5;
      }
    </style>
  </head>
  <body>
    <main class="card">
      <span class="code">Error 404</span>
      <h1>404 &ndash; Page Not Found</h1>
      <p>The page you are looking for is currently unavailable or could not be found.</p>
      <a href="/">Return to Homepage</a>
    </main>
  </body>
</html>`

export default function handler(req, res) {
  res.statusCode = 404
  res.setHeader('Content-Type', 'text/html; charset=utf-8')
  res.setHeader('X-Robots-Tag', 'noindex, nofollow')
  res.end(NOT_FOUND_HTML)
}
