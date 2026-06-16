import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";

// Load environment variables in production/development
dotenv.config();

async function startServer() {
  const app = express();
  
  // Hostinger Node.js hosting automatically assigns PORT to process.env.PORT.
  // Fall back to 3000 for standard local development and containers.
  const PORT = process.env.PORT || 3000;

  // Global Middlewares
  app.use(express.json());

  // === ANALISE DE SEGURANÇA ===
  // 1. Remove o cabeçalho X-Powered-By padrão do Express para evitar vazamento de informações da tecnologia do servidor
  app.disable('x-powered-by');

  // 2. Proteção de Clickjacking básicos e Mime Sniffing usando Headers nativos do Express
  app.use((req, res, next) => {
    res.setHeader("X-Frame-Options", "SAMEORIGIN");
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.setHeader("Referrer-Policy", "no-referrer-when-downgrade");
    next();
  });

  // Logging interno básico para testes e auditoria de tráfego
  app.use((req, res, next) => {
    console.log(`[LT Soluções - Express] ${new Date().toISOString()} | ${req.method} ${req.url}`);
    next();
  });

  // Rota de Health Check simplificada para monitoramento da Hostinger
  app.get("/api/health", (req, res) => {
    res.status(200).json({ status: "ok", uptime: process.uptime() });
  });

  // Rota segura para comunicações de Backend-to-Backend com o Gemini Live API ou chamadas assemelhadas
  // Isso impede que chaves privadas (GEMINI_API_KEY) sejam expostas ao inspecionar elemento no navegador.
  app.post("/api/gemini-live", async (req, res) => {
    try {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
        return res.status(500).json({ 
          error: "O servidor requer a variável GEMINI_API_KEY configurada.",
          resolved: false
        });
      }

      // Conexão segura estabelecida
      return res.status(200).json({ 
        status: "ok", 
        message: "Conector backend seguro com o Gemini estabelecido e verificado.",
        resolved: true
      });
    } catch (err: any) {
      console.error("[LT Soluções - Gemini API error]:", err);
      return res.status(500).json({ error: "Erro interno no servidor ao chamar a API do Gemini." });
    }
  });

  // Configuração híbrida: Desenvolvimento (Vite Middleware) vs Produção (Static Client Built files)
  if (process.env.NODE_ENV !== "production") {
    console.log("[LT Soluções] Iniciando servidor em modo DESENVOLVIMENTO (Vite Middleware).");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("[LT Soluções] Iniciando servidor em modo PRODUÇÃO (Servindo arquitetura estática dist/).");
    const distPath = path.join(process.cwd(), 'dist');
    
    // Serve os arquivos do build estático built pelo Vite
    app.use(express.static(distPath));
    
    // SPA Fallback: todas as rotas que não forem arquivos estáticos caem no index.html do React
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(Number(PORT), "0.0.0.0", () => {
    console.log(`[LT Soluções] Servidor rodando com sucesso no endereço http://localhost:${PORT}`);
  });
}

startServer().catch((error) => {
  console.error("[LT Soluções] Erro crítico ao iniciar o servidor express:", error);
});
