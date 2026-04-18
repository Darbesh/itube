import { Router } from "express";

import { getVastTag } from "../services/ad-service.js";

const router = Router();

router.get("/:placement", (request, response) => {
  const placement = request.params.placement === "midroll" ? "midroll" : "preroll";

  response.type("application/xml");
  response.send(getVastTag(placement));
});

export default router;
