
import { resgisterTaskRoutes } from "../routes/task.routes.js";
import createApp from "./app.js";


const app = createApp();

resgisterTaskRoutes(app);

app.listen(4000);
