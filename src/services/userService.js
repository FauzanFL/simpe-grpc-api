import * as grpc from "@grpc/grpc-js";
import { users } from "../data/mock_data.js";

export const userHandlers = {
  GetUser: (call, callback) => {
    const user = users.find((user) => user.id === call.request.id);
    if (!user) {
      return callback({
        code: grpc.status.NOT_FOUND,
        details: "User not found",
      });
    }
    callback(null, user);
  },

  ListUser: (call) => {
    users.forEach((user) => {
      call.write(user);
      call.end();
    });
  },
};
