"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const node_process_1 = __importDefault(require("node:process"));
const app_1 = __importDefault(require("./app"));
const dbConnectconfig_1 = require("./config/dbConnectconfig");
const PORT = node_process_1.default.env.PORT || 4000;
(0, dbConnectconfig_1.dbConnect)();
app_1.default.listen(PORT, () => {
    console.log(`Server is successfully running on port ${PORT}`);
});
