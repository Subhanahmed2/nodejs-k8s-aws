const express = require('express');
const os = require('os');
const app = express();

let visitorCount = 0;

app.get('/', (req, res) => {
  visitorCount++;
  res.send(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>Node.js on Kubernetes</title>
      <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body {
          font-family: 'Segoe UI', sans-serif;
          background: #0f172a;
          color: #e2e8f0;
          display: flex;
          justify-content: center;
          align-items: center;
          min-height: 100vh;
        }
        .card {
          background: #1e293b;
          border: 1px solid #334155;
          border-radius: 16px;
          padding: 40px;
          width: 480px;
          box-shadow: 0 25px 50px rgba(0,0,0,0.5);
        }
        .badge {
          background: #22c55e22;
          color: #22c55e;
          border: 1px solid #22c55e44;
          padding: 4px 12px;
          border-radius: 20px;
          font-size: 12px;
          display: inline-block;
          margin-bottom: 20px;
        }
        h1 {
          font-size: 24px;
          font-weight: 700;
          margin-bottom: 8px;
          color: #f8fafc;
        }
        .subtitle {
          color: #94a3b8;
          font-size: 14px;
          margin-bottom: 32px;
        }
        .info-grid {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .info-item {
          background: #0f172a;
          border: 1px solid #334155;
          border-radius: 10px;
          padding: 14px 18px;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .info-label {
          color: #64748b;
          font-size: 13px;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }
        .info-value {
          color: #38bdf8;
          font-size: 13px;
          font-family: monospace;
          max-width: 260px;
          text-align: right;
          word-break: break-all;
        }
        .visitor { color: #a78bfa; }
        .footer {
          margin-top: 28px;
          text-align: center;
          color: #475569;
          font-size: 12px;
        }
      </style>
    </head>
    <body>
      <div class="card">
        <div class="badge">● Live on Kubernetes</div>
        <h1>🚀 Node.js App</h1>
        <p class="subtitle">Running on AWS EC2 · Docker · k3s Kubernetes</p>
        <div class="info-grid">
          <div class="info-item">
            <span class="info-label">Timestamp</span>
            <span class="info-value">${new Date().toISOString()}</span>
          </div>
          <div class="info-item">
            <span class="info-label">Container ID</span>
            <span class="info-value">${os.hostname()}</span>
          </div>
          <div class="info-item">
            <span class="info-label">Visitors</span>
            <span class="info-value visitor">${visitorCount}</span>
          </div>
        </div>
        <div class="footer">Cloud Computing Project · BS CS</div>
      </div>
    </body>
    </html>
  `);
});

app.get('/health', (req, res) => {
  res.json({ status: 'healthy', uptime: process.uptime() });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`App running on port ${PORT}`));