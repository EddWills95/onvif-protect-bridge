import { Hono } from "hono";
import type { DeviceController } from "../controllers/DeviceController";
import { soapMiddleware } from "../middleware/soap.middleware";
import { actionNotSupportedFault } from "../utils/soapFault";

type Variables = {
  soapAction: string;
  soapBody: string;
};

export function createDeviceRoutes(
  controller: DeviceController
): Hono<{ Variables: Variables }> {
  const router = new Hono<{ Variables: Variables }>();

  router.post("/", soapMiddleware, (c) => {
    const action = c.get("soapAction") as string;
    const response = controller.handle(action, c);

    if (!response) {
      console.warn(`Unsupported Device action: ${action}`);
      return c.body(actionNotSupportedFault("Device", action), 500, {
        "Content-Type": "application/soap+xml",
      });
    }

    return response;
  });

  return router;
}
