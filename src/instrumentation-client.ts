import { initBotId } from "botid/client/core";

// Vercel BotID (free Basic): the help form's POST carries a browser challenge; scripts don't (help-spam H2).
initBotId({ protect: [{ path: "/api/help", method: "POST" }] });
