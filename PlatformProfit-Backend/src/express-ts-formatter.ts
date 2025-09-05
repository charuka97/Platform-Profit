import { IAuthRecord } from "./modules/auth/auth.interface";
import { ICursorPagination, IPagination } from "./modules/common/common.interface";

declare module "express-serve-static-core" {
    interface Request {
        auth: IAuthRecord;
        pageable: IPagination;
        cursorPageable: ICursorPagination;
    }
}
