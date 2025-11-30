import * as grpc from "@grpc/grpc-js";
import * as protoLoader from "@grpc/proto-loader";
import { socialServiceHandlers } from "./src/services/index.js";

const PROTO_PATH = "./src/proto/social.proto";
const GRPC_PORT = "0.0.0.0:50051"

const packageDefinition = protoLoader.loadSync(
    PROTO_PATH,
    {
        keepCase: true,
        longs: String,
        enums: String,
        defaults: true,
        oneofs: true
    }
)

const socialProto = grpc.loadPackageDefinition(packageDefinition).social

function startGrpcServer() {
    const server = new grpc.Server();

    server.addService(socialProto.SocialService.service, socialServiceHandlers)

    server.bindAsync(
        GRPC_PORT,
        grpc.ServerCredentials.createInsecure(),
        (err, port) => {
            if (err) {
                console.error(`Error binding server: ${err.message}`);
                return;
            }
            console.log(`Modular gRPC Server started on port ${port}`);
        }
    )
}

startGrpcServer();