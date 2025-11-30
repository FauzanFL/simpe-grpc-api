import * as grpc from "@grpc/grpc-js";
import { posts, users } from "../data/mock_data.js";

let POST_ID = 0;

export const postHandlers = {
    GetPost: (call, callback) => {
        const post = posts.find((post) => post.id === call.request.id);
        if (!post) {
            return callback({
                code: grpc.status.NOT_FOUND,
                details: "Post not found",
            });
        }
        callback(null, post);
    },

    ListPost: (call) => {
        posts.forEach((post) => {
            call.write(post);
            call.end();
        });
    },

    CreatePost: (call, callback) => {
        const { title, body, user_id } = call.request;

        const userExists = users.some(user => user.id === user_id)
        if (!userExists) {
            return callback({
                code: grpc.status.NOT_FOUND,
                details: "User not found",
            });
        }

        const newId = ++POST_ID
        const post = { id: newId, title, body, user_id };
        posts.push(post);
        callback(null, post);
    }
}