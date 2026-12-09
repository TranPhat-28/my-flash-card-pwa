import { ContextAwareConfirmation } from "react-confirm";
import { ConfirmDialog } from "./ConfirmDialog";

export const confirmDialog =
    ContextAwareConfirmation.createConfirmation(ConfirmDialog);
