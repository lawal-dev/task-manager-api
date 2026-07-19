import http from "http";

function createApp() {
  const routes = [];

  const app = {};

  app.get = (path, handler) => {
    routes.push({
      method: "GET",
      path,
      handler,
    });
  };

  app.post = (path, handler) => {
    routes.push({
      method: "POST",
      path,
      handler,
    });
  };

  app.put = (path, handler) => {
    routes.push({
      method: "PUT",
      path,
      handler,
    });
  };

  app.delete = (path, handler) => {
  routes.push({
    method: "DELETE",
    path,
    handler,
  });
};
  

  app.listen = (port) => {
    const server = http.createServer((req, res) => {
      let body = "";

      req.on("data", (chunk) => {
        body += chunk;
      });

      req.on("end", () => {
        // Parse JSON body if it exists
        if (body) {
          try {
            req.body = JSON.parse(body);
          } catch (error) {
            res.statusCode = 400;
            res.setHeader("Content-Type", "application/json");

            return res.end(
              JSON.stringify({
                message: "Invalid JSON",
              }),
            );
          }
        }

        // Find matching route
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

        // No matching route
        if (!route) {
          res.statusCode = 404;
          res.setHeader("Content-Type", "application/json");

          return res.end(
            JSON.stringify({
              message: "Route not found",
            }),
          );
        }

        // Extract route parameters
        req.params = {};

        const routeParts = route.path.split("/");
        const requestParts = req.url.split("/");

        routeParts.forEach((part, index) => {
          if (part.startsWith(":")) {
            const key = part.slice(1);
            req.params[key] = requestParts[index];
          }
        });

        // Execute controller
        route.handler(req, res);
      });
    });

    server.listen(port, () => {
      console.log(`🚀 Server running at http://localhost:${port}`);
    });
  };

  return app;
}

export default createApp;
