import cluster from "cluster";
import os from "os";
import { app, PORT } from "./index.ts";

const cpus = os.cpus().length;

if (cluster.isPrimary) {
  for (let i = 0; i < cpus; i++) {
    cluster.fork();
  }
} else {
  app.listen(PORT, () => {
    console.log(`PORT : ${PORT}`);
  });
}
