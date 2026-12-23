/** Path of a file in /public, with the site's basePath in front. next/image does not add it itself. */
export const asset = (path: string) => `${process.env.BASE_PATH ?? ""}${path}`;
