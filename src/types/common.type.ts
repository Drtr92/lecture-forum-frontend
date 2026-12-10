import type {Post} from "./post.type.ts";

export type PaginationResponseType<T> = {
    page: number;
    size: number;
    categoryId: number;
    list: Post[];
};