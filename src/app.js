import http from "http";

const routes = [];

function createApp() {
  const app = {};

  app.get = (path, handler) => {
    routes.push({
      method: "GET",
      path,
      handler,
    });
  };

  app.listen = (port) => {
    const server = http.createServer((req, res) => {
      const route = routes.find((route) => {
        return route.method === req.method && route.path === req.url;
      });

      if (route) {
        return route.handler(req, res);
      }

      res.statusCode = 404;

      res.end("Route not found");
    });

    server.listen(port, () => {
      console.log(`Server running on http://localhost:${port}`);
    });
  };

  return app;
}

export default createApp;
