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
        if (route.method !== req.method) {
          return false;
        }

        const routeParts = route.path.split("/");

        const requestParts = req.url.split("/");

        if (routeParts.length !== requestParts.length) {
          return false;
        }

        return routeParts.every((part, index) => {
          return part.startsWith(":") || part === requestParts[index];
        });
      });

      if (route) {
        req.params = {};

        const routeParts = route.path.split("/");

        const requestParts = req.url.split("/");

        routeParts.forEach((part, index) => {
          if (part.startsWith(":")) {
            const key = part.substring(1);

            req.params[key] = requestParts[index];
          }
        });

        // route.handler(req, res);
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
