import { postHandlers } from "./postService.js";
import { userHandlers } from "./userService.js";

export const socialServiceHandlers = {
    ...userHandlers,
    ...postHandlers
}