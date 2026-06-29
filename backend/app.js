import express from "express";
import cors from "cors";
import superAdminRoutes from "./routes/superAdminRoutes.js";
import organizationRoutes from "./routes/organizationRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import featureFlagRoutes from "./routes/featureFlagRoutes.js";

 const app = express();
  app.use(cors());
  app.use(express.json());
  app.use('/api/super-admin', superAdminRoutes);
  app.use("/api/organizations", organizationRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/features", featureFlagRoutes);

  export default app;
