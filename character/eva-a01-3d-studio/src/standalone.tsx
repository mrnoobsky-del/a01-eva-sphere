import { createRoot } from "react-dom/client";
import { Studio } from "./Studio";

const root = document.getElementById("root");
if (!root) throw new Error("missing #root");
createRoot(root).render(<Studio />);
