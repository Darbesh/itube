import { Router } from "express";

import { searchEverything } from "../services/search-service.js";

const router = Router();

router.get("/", (request, response) => {
  response.json(searchEverything(String(request.query.q ?? "")));
});

export default router;
